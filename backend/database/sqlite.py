import sqlite3
from .base import BaseConnector

class SQLiteConnector(BaseConnector):
    def __init__(self):
        self.connection = None

    def connect(self, connection_string):
        self.connection = sqlite3.connect(connection_string, check_same_thread=False)
        self.connection.row_factory = sqlite3.Row

    def disconnect(self):
        if self.connection:
            self.connection.close()

    def execute(self, sql):
        try:
            cursor = self.connection.cursor()
            cursor.execute(sql)
            if cursor.description:
                columns = [col[0] for col in cursor.description]
                rows = cursor.fetchall()
                return [dict(zip(columns, row)) for row in rows]
            self.connection.commit()
            return []
        except Exception as e:
            if self.connection:
                self.connection.rollback()
            raise e

    def get_schema(self):
        schema = {}
        cursor = self.connection.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = cursor.fetchall()
        for table in tables:
            table_name = table[0]
            cursor.execute(f"PRAGMA table_info({table_name});")
            columns = cursor.fetchall()
            col_details = {}
            for col in columns:
                col_details[col[1]] = col[2]
            
            cursor.execute(f"PRAGMA foreign_key_list({table_name});")
            fks = cursor.fetchall()
            fk_list = []
            for fk in fks:
                fk_list.append(f"Foreign Key: {fk[3]} references {fk[2]}({fk[4]})")
                
            schema[table_name] = {
                "columns": col_details,
                "foreign_keys": fk_list
            }
        return schema
