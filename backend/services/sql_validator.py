import sqlglot

def validate_sql(sql):
    try:
        sqlglot.parse(sql)
        return True
    except sqlglot.errors.SqlglotError:
        return False
