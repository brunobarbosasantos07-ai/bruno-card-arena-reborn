CREATE TABLE IF NOT EXISTS cloud_saves (
 key_hash TEXT PRIMARY KEY,
 player TEXT NOT NULL,
 revision INTEGER NOT NULL CHECK(revision>=1),
 payload TEXT NOT NULL,
 updated TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS cloud_history (
 key_hash TEXT NOT NULL,
 revision INTEGER NOT NULL,
 payload TEXT NOT NULL,
 updated TEXT NOT NULL,
 PRIMARY KEY(key_hash,revision)
);
CREATE TRIGGER IF NOT EXISTS cloud_keep_previous AFTER UPDATE OF revision ON cloud_saves
BEGIN
 INSERT OR IGNORE INTO cloud_history VALUES(OLD.key_hash,OLD.revision,OLD.payload,OLD.updated);
 DELETE FROM cloud_history WHERE key_hash=OLD.key_hash AND revision<NEW.revision-3;
END;
