from sqlalchemy import create_engine, inspect, text
from .base import BaseConnector

class SQLAlchemyConnector(BaseConnector):
    def __init__(self):
        self.engine = None
        self.connection = None

    def connect(self, connection_string):
        self.engine = create_engine(connection_string)
        self.connection = self.engine.connect()

    def disconnect(self):
        if self.connection:
            self.connection.close()
            self.connection = None
        if self.engine:
            self.engine.dispose()
            self.engine = None

    def execute(self, sql):
        try:
            result = self.connection.execute(text(sql))
            if result.returns_rows:
                return [dict(row._mapping) for row in result]
            self.connection.commit()
            return []
        except Exception as e:
            if self.connection:
                self.connection.rollback()
            raise e

    def get_schema(self):
        inspector = inspect(self.engine)
        schema = {}
        for table_name in inspector.get_table_names():
            columns = inspector.get_columns(table_name)
            col_details = {}
            for col in columns:
                col_details[col['name']] = str(col['type'])
                
            fks = inspector.get_foreign_keys(table_name)
            fk_list = []
            for fk in fks:
                fk_list.append(f"Foreign Key: {fk['constrained_columns']} references {fk['referred_table']}({fk['referred_columns']})")
                
            schema[table_name] = {
                "columns": col_details,
                "foreign_keys": fk_list
            }
        return schema
