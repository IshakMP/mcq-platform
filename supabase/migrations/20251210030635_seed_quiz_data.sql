/*
  # Seed Quiz Data

  1. Adds sample quiz topics across different subjects
  2. Adds sample questions for each topic with easy/medium/hard variations
  3. Questions include explanations for learning
*/

INSERT INTO topics (name, code, description, icon_name) VALUES
('Programming Fundamentals', 'PROG_001', 'Learn the basics of programming concepts and algorithms', 'Code'),
('Web Development', 'WEB_001', 'Master HTML, CSS, JavaScript, and web frameworks', 'Globe'),
('Data Science', 'DATA_001', 'Explore statistics, machine learning, and data analysis', 'BarChart3'),
('Mathematics', 'MATH_001', 'Strengthen your math skills across various topics', 'Calculator'),
('World History', 'HIST_001', 'Test your knowledge of important historical events', 'BookOpen'),
('General Science', 'SCI_001', 'Quiz on biology, chemistry, and physics concepts', 'Beaker')
ON CONFLICT (code) DO NOTHING;

INSERT INTO questions (topic_id, question_text, option_a, option_b, option_c, option_d, correct_option_index, explanation, difficulty)
SELECT id, 'What is the time complexity of binary search?', 'O(n)', 'O(n log n)', 'O(log n)', 'O(1)', 2, 'Binary search works on sorted arrays and eliminates half of the remaining elements in each iteration, resulting in logarithmic time complexity.', 'easy'
FROM topics WHERE code = 'PROG_001'
UNION ALL
SELECT id, 'What does the acronym API stand for?', 'Advanced Programming Interface', 'Application Programming Interface', 'Applied Process Integration', 'Automated Protocol Interpreter', 1, 'API stands for Application Programming Interface. It is a set of protocols for building software applications.', 'easy'
FROM topics WHERE code = 'PROG_001'
UNION ALL
SELECT id, 'Which sorting algorithm has the best worst-case time complexity?', 'Bubble Sort', 'Quick Sort', 'Merge Sort', 'Selection Sort', 2, 'Merge Sort and Heap Sort both have O(n log n) worst-case complexity. Merge Sort is often preferred for its consistency.', 'medium'
FROM topics WHERE code = 'PROG_001'
UNION ALL
SELECT id, 'What is memoization in dynamic programming?', 'Saving computed results for reuse', 'Randomizing input data', 'Dividing problem into subproblems', 'Creating backup copies', 0, 'Memoization is an optimization technique that stores results of expensive function calls and returns cached results when the same inputs occur again.', 'hard'
FROM topics WHERE code = 'PROG_001'
UNION ALL
SELECT id, 'What is the correct way to include CSS in HTML?', '<css> tag in body', '<style> tag in head', 'Using printf function', 'No way to include CSS', 1, 'CSS should be included in the <head> section using <style> tags or external <link> tags to ensure styles are applied before rendering.', 'easy'
FROM topics WHERE code = 'WEB_001'
UNION ALL
SELECT id, 'Which of these is NOT a CSS selector?', 'Class selector', 'Type selector', 'Loop selector', 'Pseudo-class selector', 2, 'CSS selectors include class (.), type (element), ID (#), pseudo-class (:), pseudo-element (::), and attribute selectors. Loop selector does not exist.', 'easy'
FROM topics WHERE code = 'WEB_001'
UNION ALL
SELECT id, 'What does the box model in CSS consist of?', 'Only margin and padding', 'Margin, border, padding, and content', 'Only border and content', 'Just the content area', 1, 'The CSS box model consists of content, padding, border, and margin. Understanding this is crucial for layout and spacing.', 'medium'
FROM topics WHERE code = 'WEB_001'
UNION ALL
SELECT id, 'What is a polyfill in web development?', 'A file formatting tool', 'Code that provides functionality in browsers that dont support it natively', 'A CSS framework', 'A JavaScript minimizer', 1, 'A polyfill is code that implements a feature on web browsers that do not support it. It allows developers to use modern features with backward compatibility.', 'hard'
FROM topics WHERE code = 'WEB_001'
UNION ALL
SELECT id, 'What is the sample mean?', 'The mode of the data', 'The sum of all values divided by the count', 'The middle value when sorted', 'The most frequent value', 1, 'The mean is calculated by summing all values and dividing by the number of values. It represents the average of the dataset.', 'easy'
FROM topics WHERE code = 'DATA_001'
UNION ALL
SELECT id, 'In machine learning, what does overfitting mean?', 'Training data that is too large', 'Model performing well on training data but poorly on test data', 'Using too few features', 'Having unbalanced classes', 1, 'Overfitting occurs when a model learns the training data too well, including its noise and peculiarities, leading to poor generalization on new data.', 'medium'
FROM topics WHERE code = 'DATA_001'
UNION ALL
SELECT id, 'What is the purpose of cross-validation?', 'To reduce data size', 'To assess model performance on multiple data splits', 'To increase training speed', 'To remove outliers', 1, 'Cross-validation divides data into multiple folds and trains/tests the model multiple times, providing robust performance estimates and reducing variance in results.', 'hard'
FROM topics WHERE code = 'DATA_001'
UNION ALL
SELECT id, 'What is 15 + 7?', '20', '22', '25', '30', 1, 'Simple arithmetic: 15 + 7 = 22. Breaking it down: 15 + 5 = 20, then 20 + 2 = 22.', 'easy'
FROM topics WHERE code = 'MATH_001'
UNION ALL
SELECT id, 'What is the square root of 144?', '10', '12', '14', '16', 1, 'The square root of 144 is 12 because 12 × 12 = 144.', 'easy'
FROM topics WHERE code = 'MATH_001'
UNION ALL
SELECT id, 'What is the value of sin(90 degrees)?', '0', '0.5', '1', 'Undefined', 2, 'sin(90°) = 1. This is one of the fundamental trigonometric values that students should memorize.', 'medium'
FROM topics WHERE code = 'MATH_001'
UNION ALL
SELECT id, 'What is the derivative of x^3?', '3x^2', '3x', 'x^3', '3', 0, 'Using the power rule of calculus, d/dx(x^n) = n*x^(n-1), so d/dx(x^3) = 3x^2.', 'hard'
FROM topics WHERE code = 'MATH_001'
UNION ALL
SELECT id, 'In which year did World War II end?', '1943', '1944', '1945', '1946', 2, 'World War II ended in 1945. Germany surrendered in May 1945 (VE Day) and Japan surrendered in September 1945 (VJ Day).', 'easy'
FROM topics WHERE code = 'HIST_001'
UNION ALL
SELECT id, 'Who was the first President of the United States?', 'Thomas Jefferson', 'George Washington', 'Benjamin Franklin', 'James Madison', 1, 'George Washington was the first President of the United States, serving from 1789 to 1797. He is often called the "Father of His Country."', 'easy'
FROM topics WHERE code = 'HIST_001'
UNION ALL
SELECT id, 'In what year did the Berlin Wall fall?', '1987', '1988', '1989', '1990', 2, 'The Berlin Wall fell on November 9, 1989, symbolizing the end of the Cold War and leading to German reunification.', 'medium'
FROM topics WHERE code = 'HIST_001'
UNION ALL
SELECT id, 'What was the primary cause of the French Revolution?', 'Military invasion', 'Economic crisis, famine, and inequality', 'Plague and disease', 'Religious conflict', 1, 'The French Revolution was primarily caused by economic hardship, food shortages, resentment of absolute monarchy, and Enlightenment ideas.', 'hard'
FROM topics WHERE code = 'HIST_001'
UNION ALL
SELECT id, 'What gas do plants absorb from the atmosphere?', 'Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen', 2, 'Plants absorb carbon dioxide (CO2) from the atmosphere during photosynthesis to produce glucose and oxygen.', 'easy'
FROM topics WHERE code = 'SCI_001'
UNION ALL
SELECT id, 'What is the chemical formula for water?', 'H2O2', 'H2O', 'HO2', 'O2H', 1, 'Water is H2O, consisting of two hydrogen atoms and one oxygen atom bonded together.', 'easy'
FROM topics WHERE code = 'SCI_001'
UNION ALL
SELECT id, 'What is the speed of light in vacuum?', '300 million m/s', '500 million m/s', '200 million m/s', '600 million m/s', 0, 'The speed of light is approximately 3 × 10^8 m/s or 300,000 km/s. This is a fundamental constant in physics.', 'medium'
FROM topics WHERE code = 'SCI_001'
UNION ALL
SELECT id, 'What does the theory of evolution primarily explain?', 'How the universe formed', 'How organisms change over time through natural selection', 'Why gravity exists', 'The origin of chemical elements', 1, 'Evolution explains how living organisms have changed and diversified over time through the mechanism of natural selection.', 'hard'
FROM topics WHERE code = 'SCI_001';