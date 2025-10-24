CREATE TABLE actions_registry (
    id INT PRIMARY KEY AUTO_INCREMENT,
    action VARCHAR(100),
    mood VARCHAR(20),
    date DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO actions_registry (action, mood) VALUES ('Me comí un choripan', 'Feli'), ('Se calló el portón', 'Triste');