from database.database import engine
from sqlalchemy import text

def run_migration():
    print("Mise à jour du schéma de la table system_logs...")
    queries = [
        "ALTER TABLE system_logs ADD COLUMN IF NOT EXISTS user_email VARCHAR;",
        "ALTER TABLE system_logs ADD COLUMN IF NOT EXISTS ip_address VARCHAR;",
        "ALTER TABLE system_logs ADD COLUMN IF NOT EXISTS resource_type VARCHAR;",
        "ALTER TABLE system_logs ADD COLUMN IF NOT EXISTS resource_id INTEGER;",
        "CREATE INDEX IF NOT EXISTS ix_system_logs_user_email ON system_logs (user_email);",
        "CREATE INDEX IF NOT EXISTS ix_system_logs_action ON system_logs (action);",
    ]
    
    with engine.connect() as conn:
        for q in queries:
            try:
                conn.execute(text(q))
                print(f"Exécuté: {q}")
            except Exception as e:
                print(f"Notice SQL: {e}")
        conn.commit()
    print("✅ Migration system_logs terminée avec succès !")

if __name__ == "__main__":
    run_migration()
