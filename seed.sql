-- ReLACC++ Seed Data
-- Run this SQL in your Supabase SQL Editor to populate the database

-- 1. USERS (test accounts)
INSERT INTO users (username, password, email, role, name, block, skill_level) VALUES
('admin1', 'admin123', 'admin@relacc.test', 'admin', 'System Admin', NULL, 1),
('teacher1', 'teacher123', 'teacher@relacc.test', 'teacher', 'Juan Teacher', 'Faculty', 1),
('student1', 'student123', 'student1@relacc.test', 'student', 'Maria Santos', 'CCS-101', 1),
('student2', 'student123', 'student2@relacc.test', 'student', 'Pedro Reyes', 'CCS-101', 1),
('student3', 'student123', 'student3@relacc.test', 'student', 'Ana Cruz', 'CCS-102', 1),
('student4', 'student123', 'student4@relacc.test', 'student', 'Jose Garcia', 'CCS-102', 1),
('student5', 'student123', 'student5@relacc.test', 'student', 'Liza Mendoza', 'CCS-101', 1);

-- 2. TOPICS (introductory C++ topics)
INSERT INTO topics (topic_name, description) VALUES
('Variables and Data Types', 'Learn about int, float, double, char, string, and boolean in C++'),
('Operators and Expressions', 'Arithmetic, relational, logical, and assignment operators'),
('Control Structures - If/Else', 'Conditional statements and decision making in C++'),
('Control Structures - Loops', 'For, while, and do-while loops'),
('Functions', 'Defining, calling, and passing parameters to functions'),
('Arrays', 'One-dimensional and two-dimensional arrays'),
('Strings', 'String manipulation and common string operations'),
('Pointers', 'Understanding memory addresses and pointer variables'),
('Structures', 'Creating and using struct data types');

-- 3. QUESTIONS - Topic 1: Variables and Data Types (difficulties 1-3)
INSERT INTO questions (topic_id, difficulty_level, question_text) VALUES
(1, 1, 'Which keyword is used to declare an integer variable in C++?'),
(1, 1, 'What is the correct data type to store a single character in C++?'),
(1, 1, 'Which of the following is a valid variable name in C++?'),
(1, 2, 'What is the size of an int data type on most modern 32-bit/64-bit systems?'),
(1, 2, 'Which data type should be used to store the value 3.14159?'),
(1, 2, 'What is the default value of an uninitialized local variable in C++?'),
(1, 3, 'Which of the following correctly declares and initializes a constant in C++?'),
(1, 3, 'What is the difference between float and double in C++?'),
(1, 3, 'What is the output of: cout << sizeof(bool); ?');

-- 4. QUESTIONS - Topic 2: Operators (difficulties 1-3)
INSERT INTO questions (topic_id, difficulty_level, question_text) VALUES
(2, 1, 'What is the result of 10 % 3 in C++?'),
(2, 1, 'Which operator is used for equality comparison in C++?'),
(2, 1, 'What does the ++ operator do?'),
(2, 2, 'What is the result of: 5 + 3 * 2?'),
(2, 2, 'What is the result of: (5 + 3) * 2?'),
(2, 2, 'What does the && operator represent?'),
(2, 3, 'What is the result of: 10 >> 2 (right shift)?'),
(2, 3, 'What is the result of: ~5 (bitwise NOT) in two''s complement?'),
(2, 3, 'What is the difference between = and == in C++?');

-- 5. QUESTIONS - Topic 3: If/Else (difficulties 1-3)
INSERT INTO questions (topic_id, difficulty_level, question_text) VALUES
(3, 1, 'Which keyword is used for an alternative condition in if statements?'),
(3, 1, 'What is the correct syntax for an if statement in C++?'),
(3, 1, 'What will print if: int x = 5; if (x > 3) cout << "A"; else cout << "B";'),
(3, 2, 'What is the output of: int x = 10; if (x > 5) { if (x > 8) cout << "X"; } else cout << "Y";'),
(3, 2, 'Which operator would you use to check two conditions at once in an if statement?'),
(3, 2, 'What is the ternary operator equivalent of: if (a > b) x = a; else x = b;'),
(3, 3, 'What is the output of: int x = 0; if (x = 5) cout << "True"; else cout << "False";'),
(3, 3, 'How many else-if blocks can you have in a single if-else chain?'),
(3, 3, 'What is a switch statement best used for?');

-- 6. QUESTIONS - Topic 4: Loops (difficulties 1-3)
INSERT INTO questions (topic_id, difficulty_level, question_text) VALUES
(4, 1, 'Which loop is guaranteed to execute at least once?'),
(4, 1, 'What is the correct syntax for a for loop in C++?'),
(4, 1, 'How many times does this loop execute: for(int i=0; i<5; i++)?'),
(4, 2, 'What is the output of: for(int i=1; i<=5; i+=2) cout << i << " ";'),
(4, 2, 'What keyword is used to skip the current iteration and move to the next?'),
(4, 2, 'What keyword is used to exit a loop entirely?'),
(4, 3, 'What is the output of: int i=0; while(i++ < 3) cout << i;'),
(4, 3, 'What is an infinite loop and how do you create one in C++?'),
(4, 3, 'What is the difference between while and do-while loops?');

-- 7. QUESTIONS - Topic 5: Functions (difficulties 1-3)
INSERT INTO questions (topic_id, difficulty_level, question_text) VALUES
(5, 1, 'Which keyword is used to declare a function that does not return a value?'),
(5, 1, 'What is the entry point function of every C++ program?'),
(5, 1, 'What must be done before calling a user-defined function in C++?'),
(5, 2, 'What is function overloading in C++?'),
(5, 2, 'What is passed by value vs passed by reference?'),
(5, 2, 'What is a function prototype?'),
(5, 3, 'What is a recursive function?'),
(5, 3, 'What happens if a recursive function has no base case?'),
(5, 3, 'What is the difference between call by value and call by reference?');

-- 8. ANSWERS for Topic 1 (Variables and Data Types)
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(1, 'int', 1), (1, 'integer', 0), (1, 'var', 0), (1, 'num', 0),
(2, 'char', 1), (2, 'string', 0), (2, 'byte', 0), (2, 'text', 0),
(3, 'myVar123', 1), (3, '123var', 0), (3, 'my-var', 0), (3, 'my var', 0),
(4, '4 bytes', 1), (4, '2 bytes', 0), (4, '8 bytes', 0), (4, '1 byte', 0),
(5, 'double', 1), (5, 'int', 0), (5, 'char', 0), (5, 'long', 0),
(6, 'Undefined (garbage value)', 1), (6, '0', 0), (6, 'NULL', 0), (6, '-1', 0),
(7, 'const int x = 10;', 1), (7, 'constant int x = 10;', 0), (7, 'int const x := 10;', 0), (7, 'fixed int x = 10;', 0),
(8, 'double has more precision than float', 1), (8, 'float has more precision than double', 0), (8, 'They are the same', 0), (8, 'float is for integers', 0),
(9, '1', 1), (9, '4', 0), (9, '8', 0), (9, '2', 0);

-- 9. ANSWERS for Topic 2 (Operators)
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(10, '1', 1), (10, '3', 0), (10, '0', 0), (10, '10', 0),
(11, '==', 1), (11, '=', 0), (11, '!=', 0), (11, '===', 0),
(12, 'Increments the value by 1', 1), (12, 'Decrements the value by 1', 0), (12, 'Multiplies by 2', 0), (12, 'Negates the value', 0),
(13, '11', 1), (13, '16', 0), (13, '13', 0), (13, '10', 0),
(14, '16', 1), (14, '11', 0), (14, '13', 0), (14, '10', 0),
(15, 'Logical AND', 1), (15, 'Logical OR', 0), (15, 'Bitwise AND', 0), (15, 'Assignment', 0),
(16, '2', 1), (16, '5', 0), (16, '40', 0), (16, '2.5', 0),
(17, '-6', 1), (17, '6', 0), (17, '5', 0), (17, '-5', 0),
(18, '= assigns, == compares', 1), (18, 'Both compare values', 0), (18, 'Both assign values', 0), (18, '== assigns, = compares', 0);

-- 10. ANSWERS for Topic 3 (If/Else)
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(19, 'else', 1), (19, 'otherwise', 0), (19, 'elif', 0), (19, 'or', 0),
(20, 'if (condition) { }', 1), (20, 'if condition { }', 0), (20, 'if [condition] { }', 0), (20, 'if {condition} { }', 0),
(21, 'A', 1), (21, 'B', 0), (21, 'AB', 0), (21, 'Nothing', 0),
(22, 'X', 1), (22, 'Y', 0), (22, 'XY', 0), (22, 'Nothing', 0),
(23, '&& (AND)', 1), (23, '|| (OR)', 0), (23, '& (bitwise)', 0), (23, '! (NOT)', 0),
(24, 'x = (a > b) ? a : b;', 1), (24, 'x = if (a > b) a else b;', 0), (24, 'x = a > b : a ? b;', 0), (24, 'x = (a > b) : a , b;', 0),
(25, 'True (because = is assignment)', 1), (25, 'False', 0), (25, 'Error', 0), (25, '5', 0),
(26, 'Unlimited (as many as needed)', 1), (26, 'Only 1', 0), (26, 'Maximum 5', 0), (26, 'Maximum 10', 0),
(27, 'Comparing one variable against multiple constant values', 1), (27, 'Complex range comparisons', 0), (27, 'Floating point comparisons', 0), (27, 'String comparisons only', 0);

-- 11. ANSWERS for Topic 4 (Loops)
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(28, 'do-while', 1), (28, 'for', 0), (28, 'while', 0), (28, 'foreach', 0),
(29, 'for(init; condition; update)', 1), (29, 'for(condition; init; update)', 0), (29, 'for(init; update; condition)', 0), (29, 'for(init)(condition)(update)', 0),
(30, '5 times', 1), (30, '4 times', 0), (30, '6 times', 0), (30, 'Infinite', 0),
(31, '1 3 5', 1), (31, '1 2 3 4 5', 0), (31, '2 4', 0), (31, '0 2 4', 0),
(32, 'continue', 1), (32, 'break', 0), (32, 'skip', 0), (32, 'next', 0),
(33, 'break', 1), (33, 'continue', 0), (33, 'exit', 0), (33, 'return', 0),
(34, '123', 1), (34, '0123', 0), (34, '012', 0), (34, '1234', 0),
(35, 'A loop that never ends; for(;;)', 1), (35, 'A fast loop; for(i=0;i<100000;i++)', 0), (35, 'A loop with break; while(true) break;', 0), (35, 'A recursive function', 0),
(36, 'do-while checks condition after the body', 1), (36, 'They are the same', 0), (36, 'while is faster', 0), (36, 'do-while cannot use conditions', 0);

-- 12. ANSWERS for Topic 5 (Functions)
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(37, 'void', 1), (37, 'null', 0), (37, 'empty', 0), (37, 'none', 0),
(38, 'main()', 1), (38, 'start()', 0), (38, 'run()', 0), (38, 'begin()', 0),
(39, 'It must be declared/defined before calling', 1), (39, 'No need to declare', 0), (39, 'It must be private', 0), (39, 'It must be in main.cpp', 0),
(40, 'Multiple functions with the same name but different parameters', 1), (40, 'A function that calls itself', 0), (40, 'A function with no return type', 0), (40, 'A function inside another function', 0),
(41, 'By value copies the data; by reference uses the original variable', 1), (41, 'They are the same', 0), (41, 'By value is faster', 0), (41, 'By reference copies the data', 0),
(42, 'A declaration of a function before its definition', 1), (42, 'A function inside a class', 0), (42, 'A function template', 0), (42, 'A default function', 0),
(43, 'A function that calls itself', 1), (43, 'A function with no parameters', 0), (43, 'A function that returns void', 0), (43, 'A main function', 0),
(44, 'Stack overflow / infinite recursion', 1), (44, 'It runs once and stops', 0), (44, 'It returns 0', 0), (44, 'It gives a compiler error', 0),
(45, 'Call by value copies; call by reference uses the original memory location', 1), (45, 'They are identical', 0), (45, 'Call by value is faster', 0), (45, 'Call by reference cannot modify values', 0);

-- 13. CONFIG
INSERT INTO config (rlparameters, difficultyrules, topicavailability) VALUES
('{"correctStreakThreshold": 3, "wrongStreakThreshold": 2, "reward": 1, "penalty": -1}',
'{"min": 1, "max": 5}',
'{"1": true, "2": true, "3": true, "4": true, "5": true, "6": true, "7": true, "8": true, "9": true}');
