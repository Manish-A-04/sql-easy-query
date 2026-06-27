class BaseConnector:
    def connect(self, connection_string):
        raise NotImplementedError

    def disconnect(self):
        raise NotImplementedError

    def execute(self, sql):
        raise NotImplementedError

    def get_schema(self):
        raise NotImplementedError
