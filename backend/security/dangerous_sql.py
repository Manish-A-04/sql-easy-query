import sqlglot

BLOCKED_COMMANDS = {
    "delete", "drop", "truncate", "alter", "update", "insert", "exec", "call", "merge"
}

def is_dangerous_sql(sql):
    try:
        parsed_list = sqlglot.parse(sql)
        for parsed in parsed_list:
            if parsed:
                command_type = type(parsed).__name__.lower()
                if command_type in BLOCKED_COMMANDS:
                    return True
        return False
    except sqlglot.errors.SqlglotError:
        return True
