CREATE TABLE audit_logs (
                            audit_id BIGSERIAL PRIMARY KEY,
                            user_id BIGINT NOT NULL,
                            entity_name VARCHAR(100) NOT NULL,
                            entity_id BIGINT NOT NULL,
                            action VARCHAR(50) NOT NULL,
                            timestamp TIMESTAMP NOT NULL,

                            CONSTRAINT fk_audit_user
                                FOREIGN KEY (user_id)
                                    REFERENCES users(id)
);