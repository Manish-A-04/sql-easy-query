from database.sqlite import SQLiteConnector
from database.sqlalchemy_connector import SQLAlchemyConnector

class ConnectionPool:
    def __init__(self):
        self.connections = {}

    def get_connection(self, session_id):
        return self.connections.get(session_id)

    def add_connection(self, session_id, db_type, connection_string, read_only=True):
        try:
            if db_type == "sqlite":
                connector = SQLiteConnector()
            else:
                connector = SQLAlchemyConnector()
                
            connector.db_type = db_type
            connector.read_only = read_only
            connector.connect(connection_string)
            self.connections[session_id] = connector
            return True
        except Exception as e:
            print(f"Error connecting to database: {e}")
            return False

    def remove_connection(self, session_id):
        if session_id in self.connections:
            self.connections[session_id].disconnect()
            del self.connections[session_id]

connection_pool = ConnectionPool()
