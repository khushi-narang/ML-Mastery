//JS
// script.js

// --- GLOBAL VARIABLES ---
let userProgress = {
    completedTopics: new Set(),
    completedProjects: new Set(),
    achievements: new Set(),
    timeSpent: 0,
};
let sessionStartTime = Date.now();

// --- TOPIC CONTENT DATABASE ---
// This object holds all the educational content for the topics.
// In a real-world application, this would likely be fetched from a server.
const topicContent = {
    'introduction': {
        title: 'Introduction to Machine Learning',
        content: `
            <h3>Welcome to Machine Learning!</h3>
            <p>Machine Learning (ML) is a subset of artificial intelligence focused on building systems that learn and improve from data, without being explicitly programmed for every task. Instead of writing code with specific instructions, ML algorithms are trained on large datasets to recognize patterns, make predictions, and adapt to new information.</p>
            <h4>Key Concepts:</h4>
            <ul>
                <li><strong>Data:</strong> The foundation of ML. Both structured (like spreadsheets) and unstructured (like images, text, or audio) data are used to train models.</li>
                <li><strong>Algorithms:</strong> The mathematical methods or procedures used to learn from data and detect patterns.</li>
                <li><strong>Models:</strong> The output of the learning process. A trained model is a "program" that can take new data and make a prediction or classification.</li>
            </ul>
            <h4>Why ML Matters:</h4>
            <p>ML powers a wide array of modern technologies, from personalized recommendations on streaming services to advanced medical diagnostics and self-driving cars. Its ability to find insights in vast amounts of data makes it a transformative field in almost every industry.</p>
            <p><a href="https://www.youtube.com/watch?v=GwIo3gDZCVQ" target="_blank">Watch: Introduction to Machine Learning by Simplilearn</a></p>
        `
    },
    'what-is-ml': {
        title: 'What is Machine Learning?',
        content: `
            <h3>Defining Machine Learning</h3>
            <p>A classic definition by Arthur Samuel states that "ML is the field of study that gives computers the ability to learn without being explicitly programmed." This is a paradigm shift from traditional programming, where every rule must be hand-coded by a developer.</p>
            <h4>Traditional Programming vs. ML:</h4>
            <ul>
                <li><strong>Traditional Programming:</strong> You provide the computer with specific rules (the Program) to process data (Input) and produce a desired result (Output). Example: A program to calculate a student's grade based on a fixed formula.</li>
                <li><strong>ML Approach:</strong> You provide the computer with a set of example data (Input) and the desired results (Output) for that data. The algorithm then "discovers" the underlying rules (the trained model or Program) that connect them. Example: Training a model on images of cats and dogs to recognize new images as either "cat" or "dog."</li>
            </ul>
            <p>ML enables automation of tasks that are too complex or dynamic for traditional programming, such as understanding human language or identifying objects in a video.</p>
            <p><a href="https://www.youtube.com/watch?v=ukzFI9rgwfU" target="_blank">Watch: Machine Learning Explained by Simplilearn</a></p>
        `
    },
    'types': {
        title: 'Types of Machine Learning',
        content: `
            <h3>Three Main Types of Machine Learning</h3>
            <p>The approach an ML algorithm takes to learn from data falls into three main categories:</p>
            <h4>1. Supervised Learning</h4>
            <p>This is the most common type. The algorithm learns from a "labeled" dataset, which means each data point has a corresponding correct output. The goal is to learn a mapping from inputs to outputs. Common tasks include: <strong>Classification</strong> (predicting a category, like "spam" or "not spam") and <strong>Regression</strong> (predicting a continuous value, like house prices).</p>
            <h4>2. Unsupervised Learning</h4>
            <p>The algorithm is given an "unlabeled" dataset and must find hidden patterns and structures on its own. It's used for exploratory analysis. Common tasks include: <strong>Clustering</strong> (grouping similar data points together) and <strong>Dimensionality Reduction</strong> (reducing the number of features while retaining important information).</p>
            <h4>3. Reinforcement Learning</h4>
            <p>An agent learns by interacting with an environment. It receives rewards for desired behaviors and penalties for undesired ones. The goal is to learn a policy that maximizes the cumulative reward. This type of learning is used to train agents for tasks like playing games or controlling robotic arms.</p>
            <p><a href="https://www.youtube.com/watch?v=Gv9_4yMHFhI" target="_blank">Watch: Types of Machine Learning by Edureka</a></p>
        `
    },
    'real-world': {
        title: 'Real-world Applications of ML',
        content: `
            <h3>Machine Learning in Action</h3>
            <p>Machine learning is integrated into our daily lives, often without us even realizing it. Here are some prominent examples:</p>
            <ul>
                <li><strong>Recommendation Systems:</strong> Platforms like Netflix and Amazon use ML to analyze your viewing or purchase history and suggest products, movies, or shows you might like.</li>
                <li><strong>Virtual Assistants:</strong> Siri, Alexa, and Google Assistant use natural language processing (a subfield of ML) to understand your spoken commands and respond to your queries.</li>
                <li><strong>Image Recognition:</strong> This technology allows social media platforms to auto-tag people in photos, and is critical for autonomous vehicles to "see" and identify objects on the road.</li>
                <li><strong>Spam Filtering:</strong> Your email provider uses a classification model to analyze incoming messages and determine if they are legitimate or unwanted spam, automatically moving them to a separate folder.</li>
                <li><strong>Medical Diagnosis:</strong> ML models can analyze medical images (like X-rays or MRIs) to assist doctors in detecting diseases like tumors with high accuracy.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=cKlnR-CB3tk" target="_blank">Watch: Real World Machine Learning Applications by Simplilearn</a></p>
        `
    },
    'environment': {
        title: 'Setting up the ML Environment',
        content: `
            <h3>Tools for Your ML Journey</h3>
            <p>Before you start building models, you need the right tools. The Python programming language is the de-facto standard for machine learning due to its simplicity and the vast ecosystem of libraries available.</p>
            <ol>
                <li><strong>Python:</strong> The go-to language for ML development. It has an extensive collection of open-source libraries that simplify complex tasks.</li>
                <li><strong>Jupyter Notebooks:</strong> An interactive coding environment that allows you to write and run code, display visualizations, and see output in a single document. It's excellent for data exploration and rapid prototyping.</li>
                <li><strong>Key Libraries:</strong>
                    <ul>
                        <li><strong>NumPy:</strong> Provides powerful tools for working with multi-dimensional arrays and matrices, which are fundamental to most ML algorithms.</li>
                        <li><strong>Pandas:</strong> Offers easy-to-use data structures and data analysis tools for manipulating and cleaning datasets.</li>
                        <li><strong>Scikit-learn:</strong> The most popular library for traditional ML algorithms. It provides a simple and consistent interface for a wide range of tasks.</li>
                        <li><strong>Matplotlib & Seaborn:</strong> Libraries for creating static, animated, and interactive visualizations in Python. Matplotlib is a foundational library, while Seaborn provides a higher-level interface for creating more attractive and informative statistical graphics.</li>
                    </ul>
                </li>
            </ol>
            <p><a href="https://www.youtube.com/watch?v=XXuXvmFoN4I" target="_blank">Watch: Setting up Python Environment by freeCodeCamp.org</a></p>
        `
    },
    'preprocessing': {
        title: 'Data Preprocessing',
        content: `
            <h3>Why Preprocess Data?</h3>
            <p>In the real world, data is rarely clean and ready for analysis. The quality of your data directly impacts the performance of your machine learning model. Data preprocessing is the crucial step of cleaning and transforming raw data into a format that is more suitable for machine learning algorithms.</p>
            <h4>Key Preprocessing Steps:</h4>
            <ul>
                <li><strong>Handling Missing Values:</strong> This involves techniques to deal with missing data points, such as filling them with the mean, median, or a specific value, or simply removing the data points.</li>
                <li><strong>Scaling Features:</strong> Many algorithms perform better when numerical input variables are on a similar scale. This involves methods like standardization (converting data to have a mean of 0 and a standard deviation of 1) or normalization (scaling data to a range, e.g., 0 to 1).</li>
                <li><strong>Encoding Categorical Variables:</strong> Machine learning algorithms can't directly process text-based categorical data (e.g., 'red', 'blue', 'green'). This step involves converting these categories into numerical format, often using techniques like One-Hot Encoding or Label Encoding.</li>
                <li><strong>Handling Outliers:</strong> Identifying and managing data points that are significantly different from others, which can skew model performance.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=4vryPwLtjIg" target="_blank">Watch: Data Preprocessing by Simplilearn</a></p>
        `
    },
    'visualization': {
        title: 'Data Visualization',
        content: `
            <h3>Visualizing Data</h3>
            <p>Data visualization is the graphical representation of data. It helps in understanding complex datasets by providing a visual summary, making it easier to identify trends, patterns, and outliers that might be hidden in raw data. It's a key step in exploratory data analysis (EDA).</p>
            <h4>Common Plot Types:</h4>
            <ul>
                <li><strong>Line plots:</strong> Show trends over time or continuous variables.</li>
                <li><strong>Histograms:</strong> Display the distribution of a single numerical variable.</li>
                <li><strong>Scatter plots:</strong> Illustrate the relationship between two numerical variables. They are great for spotting correlations or clusters.</li>
                <li><strong>Bar charts:</strong> Compare different categories.</li>
                <li><strong>Heatmaps:</strong> Show relationships between two categorical variables using color intensity.</li>
            </ul>
            <p>The Matplotlib and Seaborn libraries in Python are widely used for creating these visualizations, providing a powerful way to communicate insights from your data.</p>
            <p><a href="https://www.youtube.com/watch?v=0P7QnIQDBJY" target="_blank">Watch: Data Visualization with Matplotlib & Seaborn by freeCodeCamp.org</a></p>
        `
    },
    'linear-regression': {
        title: 'Linear Regression',
        content: `
            <h3>Predictive Modelling: The Hello World of ML</h3>
            <p>Linear Regression is one of the simplest and most fundamental supervised learning algorithms. It's used for **regression** tasks, where the goal is to predict a continuous output value (e.g., predicting the price of a house or a student's test score). The model assumes a linear relationship between the input variables (features) and the single output variable.</p>
            <h4>Equation:</h4>
            <p>The relationship is modeled using a straight line equation: <strong>Y = b0 + b1X + ε</strong></p>
            <ul>
                <li><strong>Y:</strong> The dependent variable (the value you are trying to predict).</li>
                <li><strong>X:</strong> The independent variable (the input feature).</li>
                <li><strong>b0:</strong> The intercept of the line.</li>
                <li><strong>b1:</strong> The slope of the line, which represents the effect of X on Y.</li>
                <li><strong>ε:</strong> The random error term.</li>
            </ul>
            <p>The algorithm's job is to find the best possible values for b0 and b1 that minimize the difference between the predicted values and the actual values in the training data.</p>
            <p><a href="https://www.youtube.com/watch?v=nk2CQITm_eo" target="_blank">Watch: Linear Regression by StatQuest</a></p>
        `
    },
    'logistic-regression': {
        title: 'Logistic Regression',
        content: `
            <h3>Classification Problem</h3>
            <p>Despite its name, Logistic Regression is a supervised learning algorithm used for **classification** problems. Instead of predicting a continuous value, it predicts the probability of a data point belonging to a particular class (e.g., 0 or 1). It uses the **sigmoid function** to transform the output into a probability value between 0 and 1.</p>
            <h4>Applications:</h4>
            <ul>
                <li><strong>Email Spam Detection:</strong> Classifying an email as "spam" or "not spam."</li>
                <li><strong>Medical Diagnosis:</strong> Predicting whether a patient has a certain disease or not based on their symptoms.</li>
                <li><strong>Customer Churn Prediction:</strong> Determining if a customer is likely to cancel their subscription.</li>
            </ul>
            <p>The model learns to find a decision boundary that best separates the classes in the feature space.</p>
            <p><a href="https://www.youtube.com/watch?v=yIYKR4sgzI8" target="_blank">Watch: Logistic Regression by StatQuest</a></p>
        `
    },
    'decision-trees': {
        title: 'Decision Trees',
        content: `
            <h3>Hierarchical Decision Making</h3>
            <p>A Decision Tree is a supervised learning algorithm that can be used for both classification and regression. It builds a model in the form of a tree structure, where each internal node represents a test on a feature, each branch represents the outcome of the test, and each leaf node holds the class label or a continuous value.</p>
            <ul>
                <li><strong>How it works:</strong> The tree is built by recursively splitting the data based on the features that provide the most information gain, aiming to create the purest possible leaf nodes.</li>
                <li><strong>Advantages:</strong> Decision trees are highly interpretable and easy to understand. They can handle both numerical and categorical data without much preprocessing.</li>
                <li><strong>Disadvantages:</strong> They can be prone to overfitting, where the model becomes too complex and performs poorly on new, unseen data. This is often addressed by using ensemble methods like Random Forests.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=7VeUPuFGJHk" target="_blank">Watch: Decision Trees by StatQuest</a></p>
        `
    },
    'knn': {
        title: 'K-Nearest Neighbors',
        content: `
            <h3>Instance-Based Learning</h3>
            <p>K-Nearest Neighbors (KNN) is a simple, non-parametric, supervised learning algorithm used for both classification and regression. It is an **instance-based learning** algorithm, meaning it does not explicitly learn a model but instead memorizes the entire training dataset. When a new data point needs to be classified, it looks at the 'k' nearest data points in the training set and assigns the new data point a label based on the majority class of its neighbors.</p>
            <ul>
                <li><strong>How it works:</strong> The "distance" between data points is usually calculated using metrics like Euclidean distance. The choice of 'k' is crucial; a small 'k' can be noisy, while a large 'k' can lead to misclassification.</li>
                <li><strong>Advantages:</strong> Simple to implement and understand. It can adapt easily as new data is added.</li>
                <li><strong>Disadvantages:</strong> Can be computationally expensive for large datasets, as it needs to calculate distances for every new prediction. It is also sensitive to the scale of the features.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=HVXime0nQeI" target="_blank">Watch: KNN Algorithm by StatQuest</a></p>
        `
    },
    'svm': {
        title: 'Support Vector Machines',
        content: `
            <h3>Optimal Separating Hyperplane</h3>
            <p>A Support Vector Machine (SVM) is a powerful supervised learning algorithm used for classification and regression. The core idea behind SVM is to find the best possible **hyperplane** in a high-dimensional space that distinctly separates the data points of different classes. The "best" hyperplane is the one that has the largest distance, or **margin**, to the nearest training data point of any class. These closest data points are called **support vectors**.</p>
            <ul>
                <li><strong>How it works:</strong> SVM aims to find a robust decision boundary that generalizes well to new data. For non-linear data, SVM uses the "kernel trick" to implicitly map the data into a higher-dimensional space where a linear separation is possible.</li>
                <li><strong>Applications:</strong> Image classification, text classification, and bioinformatics.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=efR1C6CvhmE" target="_blank">Watch: SVM by StatQuest</a></p>
        `
    },
    'train-test-split': {
        title: 'Train-Test Split & Cross Validation',
        content: `
            <h3>Model Validation</h3>
            <p>A critical step in machine learning is evaluating how well your model performs on new, unseen data. To do this, you split your dataset into two or more parts. The most common method is the **Train-Test Split**.</p>
            <h4>Train-Test Split:</h4>
            <p>You divide your dataset into a training set (typically 70-80% of the data) and a testing set. The model is trained exclusively on the training set. After training, its performance is evaluated on the testing set. This gives you an unbiased estimate of the model's performance and helps you check for overfitting.</p>
            <h4>Cross-Validation:</h4>
            <p>A more robust technique for model evaluation. In **k-fold cross-validation**, the dataset is split into 'k' equal-sized folds. The model is trained on k-1 folds and tested on the remaining fold. This process is repeated 'k' times, with each fold serving as the test set exactly once. The results are then averaged to get a more reliable performance metric.</p>
            <p><a href="https://www.youtube.com/watch?v=6dbrR-WymjI" target="_blank">Watch: Train-Test Split by StatQuest</a></p>
        `
    },
    'confusion-matrix': {
        title: 'Confusion Matrix',
        content: `
            <h3>Model Performance Summary</h3>
            <p>The Confusion Matrix is a table used to summarize the performance of a classification model. It compares the model's predictions to the actual class labels, providing a clear visual breakdown of correct and incorrect predictions.</p>
            <h4>Key Components:</h4>
            <ul>
                <li><strong>True Positives (TP):</strong> The model correctly predicted the positive class.</li>
                <li><strong>True Negatives (TN):</strong> The model correctly predicted the negative class.</li>
                <li><strong>False Positives (FP):</strong> The model incorrectly predicted the positive class (Type I error).</li>
                <li><strong>False Negatives (FN):</strong> The model incorrectly predicted the negative class (Type II error).</li>
            </ul>
            <p>The Confusion Matrix is a foundational tool for calculating various performance metrics like Accuracy, Precision, and Recall.</p>
            <p><a href="https://www.youtube.com/watch?v=Kdsp6soqA7o" target="_blank">Watch: Confusion Matrix by StatQuest</a></p>
        `
    },
    'metrics': {
        title: 'Performance Metrics',
        content: `
            <h3>How Good is the Model?</h3>
            <p>Once you have a confusion matrix, you can calculate various metrics to evaluate your model's performance. No single metric is perfect; the best one to use depends on the specific problem you are trying to solve.</p>
            <ul>
                <li><strong>Accuracy:</strong> The proportion of all correct predictions (TP + TN) out of the total number of predictions. It can be misleading for imbalanced datasets.</li>
                <li><strong>Precision:</strong> The proportion of positive predictions that were actually correct (TP / (TP + FP)). It measures how many of the "positive" predictions were correct.</li>
                <li><strong>Recall:</strong> The proportion of actual positive cases that were correctly identified (TP / (TP + FN)). It measures how many of the "positive" cases were found by the model.</li>
                <li><strong>F1-Score:</strong> The harmonic mean of Precision and Recall. It provides a single score that balances both metrics, especially useful for imbalanced datasets.</li>
                <li><strong>ROC-AUC:</strong> The Receiver Operating Characteristic (ROC) curve and Area Under the Curve (AUC) are used to evaluate the performance of classification models across different classification thresholds. A higher AUC indicates a better-performing model.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=85dtiMz9tSo" target="_blank">Watch: Model Evaluation Metrics by StatQuest</a></p>
        `
    },
    'clustering': {
        title: 'Clustering with K-Means',
        content: `
            <h3>Grouping Similar Data</h3>
            <p>K-Means is a popular **unsupervised learning** algorithm used for **clustering**. The goal of clustering is to partition a dataset into groups, or "clusters," of similar data points. The algorithm works by iteratively assigning each data point to the cluster with the nearest mean (or centroid).</p>
            <h4>How it Works:</h4>
            <ol>
                <li>You specify the number of clusters you want, 'K'.</li>
                <li>The algorithm randomly initializes 'K' cluster centroids.</li>
                <li>It then iteratively assigns each data point to the nearest centroid and re-calculates the centroid as the mean of the points in its cluster.</li>
                <li>The process stops when the assignments no longer change.</li>
            </ol>
            <p>K-Means is widely used in market segmentation, document clustering, and anomaly detection.</p>
            <p><a href="https://www.youtube.com/watch?v=4b5d3muPQmA" target="_blank">Watch: K-Means Clustering by StatQuest</a></p>
        `
    },
    'hierarchical': {
        title: 'Hierarchical Clustering',
        content: `
            <h3>Dendrogram-based Clustering</h3>
            <p>Hierarchical clustering is another unsupervised learning method that aims to build a hierarchy of clusters. It can be either **agglomerative** (bottom-up, where each data point starts in its own cluster and clusters are merged) or **divisive** (top-down, where all data points start in one cluster and are split into smaller clusters).</p>
            <h4>Dendrogram:</h4>
            <p>The result of hierarchical clustering is a **dendrogram**, a tree-like diagram that shows the sequence of merges or splits. The height of the branches in the dendrogram indicates the dissimilarity between clusters, helping you decide on the optimal number of clusters by visually inspecting the tree.</p>
            <ul>
                <li><strong>Advantages:</strong> You don't need to specify the number of clusters beforehand. The dendrogram provides a rich visualization of the cluster relationships.</li>
                <li><strong>Disadvantages:</strong> Can be computationally expensive for large datasets.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=7xHsRkIkx8I" target="_blank">Watch: Hierarchical Clustering by StatQuest</a></p>
        `
    },
    'dimensionality': {
        title: 'Dimensionality Reduction',
        content: `
            <h3>Reducing Feature Space</h3>
            <p>Dimensionality reduction is the process of reducing the number of random variables (features) under consideration. High-dimensional data can lead to issues like increased computation time and the "curse of dimensionality," where models become harder to train. **Principal Component Analysis (PCA)** is a popular unsupervised technique for this task.</p>
            <h4>Principal Component Analysis (PCA):</h4>
            <p>PCA works by transforming the data into a new coordinate system where the new axes, called **Principal Components**, capture the maximum variance in the data. The first principal component holds the most variance, the second holds the next most, and so on. By keeping only the first few principal components, you can reduce the number of features while retaining most of the important information.</p>
            <ul>
                <li><strong>Benefits:</strong> Faster computation, noise reduction, and easier data visualization.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=FgakZw6K1QQ" target="_blank">Watch: PCA Dimensionality Reduction by StatQuest</a></p>
        `
    },
    'ensemble': {
        title: 'Ensemble Learning',
        content: `
            <h3>Combining Multiple Models</h3>
            <p>Ensemble learning is a powerful technique that combines the predictions from multiple base models to improve overall performance and robustness. The core idea is that a group of "weak learners" can form a "strong learner" when their individual predictions are aggregated.</p>
            <h4>Key Ensemble Methods:</h4>
            <ul>
                <li><strong>Bagging (Bootstrap Aggregating):</strong> Trains multiple models on different random subsets of the data (with replacement) and averages their predictions. **Random Forest** is a classic example that builds an ensemble of decision trees.</li>
                <li><strong>Boosting:</strong> Builds models sequentially, with each new model focusing on correcting the errors made by the previous ones. **AdaBoost** and **Gradient Boosting** are popular examples.</li>
                <li><strong>Stacking:</strong> Trains a "meta-model" to combine the predictions of several base models.</li>
            </ul>
            <p>Ensemble methods are often used to win Kaggle competitions due to their superior performance and stability.</p>
            <p><a href="https://www.youtube.com/watch?v=J4Wdy0Wc_xQ" target="_blank">Watch: Ensemble Learning by StatQuest</a></p>
        `
    },
    'neural-networks': {
        title: 'Introduction to Neural Networks',
        content: `
            <h3>Artificial Neural Networks</h3>
            <p>Inspired by the human brain, an Artificial Neural Network (ANN) is a computational model consisting of interconnected "neurons" organized in layers. They are the foundation of deep learning and are exceptionally good at learning complex patterns in large datasets.</p>
            <h4>How They Work:</h4>
            <p>A simple neural network has three layers: an **input layer** (receives data), one or more **hidden layers** (where the "magic" happens, processing the data), and an **output layer** (produces the final prediction). Each connection between neurons has a weight, and the network learns by adjusting these weights during the training process to minimize prediction errors.</p>
            <ul>
                <li><strong>Deep Learning:</strong> The term "deep learning" refers to neural networks with many hidden layers.</li>
                <li><strong>Applications:</strong> Used in image recognition, natural language processing, and speech recognition.</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=aircAruvnKk" target="_blank">Watch: Neural Networks by 3Blue1Brown</a></p>
        `
    },
    'llm': {
        title: 'Large Language Models',
        content: `
            <h3>Power of Language Models</h3>
            <p>Large Language Models (LLMs) are a type of neural network specifically designed to understand and generate human language. They are trained on massive text datasets, allowing them to learn grammar, syntax, semantics, and even some world knowledge. This training enables them to perform a wide range of tasks, from writing articles and answering questions to summarizing text and translating languages.</p>
            <h4>Examples & Capabilities:</h4>
            <ul>
                <li><strong>GPT-4, BERT, T5:</strong> These are some of the most well-known LLMs. They are the backbone of many modern AI applications.</li>
                <li><strong>Natural Language Processing (NLP) Tasks:</strong> LLMs are the state-of-the-art for tasks like sentiment analysis, text summarization, machine translation, and text generation.</li>
            </ul>
            <p>LLMs are characterized by their enormous size (billions of parameters) and their ability to generalize to new, unseen tasks with minimal or no fine-tuning.</p>
            <p><a href="https://www.youtube.com/watch?v=8V20TApL7Xw" target="_blank">Watch: Large Language Models Explained by Simplilearn</a></p>
        `
    },
    'computer-vision': {
        title: 'Computer Vision & OpenCV',
        content: `
            <h3>Image & Video Processing</h3>
            <p>Computer Vision is a field of AI that enables computers to "see," identify, and process images and videos in the same way that humans do. It involves tasks like object detection, image classification, and segmentation. **OpenCV** (Open Source Computer Vision Library) is the most popular open-source library for computer vision tasks.</p>
            <h4>Key Applications:</h4>
            <ul>
                <li><strong>Face detection:</strong> Identifying the presence of a face in an image.</li>
                <li><strong>Object recognition:</strong> Identifying objects within an image (e.g., cars, pedestrians, traffic lights). This is crucial for self-driving cars.</li>
                <li><strong>Image segmentation:</strong> Dividing an image into different parts or objects.</li>
            </ul>
            <p>OpenCV provides a powerful set of tools for manipulating images, performing feature detection, and implementing machine learning algorithms for vision tasks.</p>
            <p><a href="https://www.youtube.com/watch?v=oXlwWbU8l2o" target="_blank">Watch: OpenCV Python Tutorial by freeCodeCamp.org</a></p>
        `
    }
};


// --- EVENT LISTENERS & INITIALIZATION ---

// Fires when the initial HTML document has been completely loaded and parsed.
document.addEventListener('DOMContentLoaded', () => {
    // Simulate loading time and then fade out the loading screen.
    setTimeout(() => {
        document.getElementById('loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loading-screen').style.display = 'none';
        }, 500); // Wait for fade-out transition
    }, 1500); // Minimum loading time

    // Load user progress from local storage.
    loadProgress();

    // Set up all the interactive event listeners.
    setupEventListeners();

    // Set up the intersection observer for scroll animations.
    setupIntersectionObserver();

    // Start tracking time spent on the page.
    setInterval(updateTimeSpent, 1000);
});

/**
 * Sets up all necessary event listeners for the page.
 */
function setupEventListeners() {
    // Navigation link clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            navigateTo(sectionId);
            // Close hamburger menu on link click
            document.getElementById('nav-menu').classList.remove('active');
            document.getElementById('hamburger').classList.remove('active');
        });
    });

    // Hamburger menu for mobile
    document.getElementById('hamburger').addEventListener('click', () => {
        document.getElementById('hamburger').classList.toggle('active');
        document.getElementById('nav-menu').classList.toggle('active');
    });

    // Module card headers for expanding/collapsing content
    document.querySelectorAll('.module-header').forEach(header => {
        header.addEventListener('click', () => {
            const moduleCard = header.closest('.module-card');
            moduleCard.classList.toggle('open');
        });
    });

    // Topic clicks to open the modal
    document.querySelectorAll('.topic').forEach(topic => {
        topic.addEventListener('click', () => {
            const topicId = topic.getAttribute('data-topic');
            if (!topic.classList.contains('locked')) {
                openTopicModal(topicId);
            } else {
                // Optional: Add a small animation or message for locked topics
                topic.classList.add('shake');
                setTimeout(() => topic.classList.remove('shake'), 500);
            }
        });
    });

    // Modal close button
    document.querySelector('.modal .close').addEventListener('click', closeTopicModal);

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('topicModal');
        if (event.target == modal) {
            closeTopicModal();
        }
    });
}


// --- NAVIGATION ---

/**
 * Handles navigation between sections.
 * @param {string} sectionId - The ID of the section to navigate to.
 */
function navigateTo(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show the target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update active state on nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });

    // Scroll to the top of the page
    window.scrollTo(0, 0);
}

/**
 * Function for the "Start Your Journey" button.
 */
function startJourney() {
    navigateTo('learn');
}


// --- MODAL LOGIC ---

/**
 * Opens the topic modal with content for the given topic ID.
 * @param {string} topicId - The ID of the topic to display.
 */
function openTopicModal(topicId) {
    const topicData = topicContent[topicId];
    if (!topicData) {
        console.error(`No content found for topic: ${topicId}`);
        return;
    }

    const modal = document.getElementById('topicModal');
    document.getElementById('modalTitle').textContent = topicData.title;
    const modalContent = document.getElementById('modalContent');
    modalContent.innerHTML = topicData.content;

    // Remove existing buttons before adding a new one
    const oldButton = modalContent.querySelector('.complete-btn');
    if(oldButton) oldButton.remove();

    // Add "Mark as Complete" button if the topic isn't already completed
    if (!userProgress.completedTopics.has(topicId)) {
        const completeButton = document.createElement('button');
        completeButton.textContent = 'Mark as Complete';
        completeButton.className = 'cta-button complete-btn';
        completeButton.onclick = () => completeTopic(topicId);
        modalContent.appendChild(completeButton);
    }

    modal.style.display = 'block';
}

/**
 * Closes the topic modal.
 */
function closeTopicModal() {
    document.getElementById('topicModal').style.display = 'none';
}


// --- PROGRESS TRACKING ---

/**
 * Marks a topic as complete and updates the UI and progress data.
 * @param {string} topicId - The ID of the topic to complete.
 */
function completeTopic(topicId) {
    userProgress.completedTopics.add(topicId);
    saveProgress();
    updateUI();
    closeTopicModal();
}

/**
 * Updates the entire UI based on the current userProgress object.
 */
function updateUI() {
    // Update topic statuses (lock/unlock/completed)
    const allTopics = document.querySelectorAll('.topic');
    allTopics.forEach((topic, index) => {
        const topicId = topic.getAttribute('data-topic');
        const statusIcon = topic.querySelector('.topic-status i');

        if (userProgress.completedTopics.has(topicId)) {
            topic.classList.remove('locked');
            topic.classList.add('completed');
            statusIcon.className = 'fas fa-check-circle';

            // Unlock the next topic
            if (index + 1 < allTopics.length) {
                const nextTopic = allTopics[index + 1];
                // Check if the next topic belongs to the same module
                if (topic.closest('.module-card') === nextTopic.closest('.module-card')) {
                    nextTopic.classList.remove('locked');
                    nextTopic.querySelector('.topic-status i').className = 'fas fa-play-circle';
                }
            }
        }
    });

    // Unlock the first topic of the next module if a module is complete
    const moduleCards = document.querySelectorAll('.module-card');
    moduleCards.forEach((module, index) => {
        const topicsInModule = module.querySelectorAll('.topic');
        const completedInModule = Array.from(topicsInModule).filter(t => userProgress.completedTopics.has(t.dataset.topic));

        if (topicsInModule.length > 0 && topicsInModule.length === completedInModule.length) {
            // If this module is complete, unlock the first topic of the next module
            if (index + 1 < moduleCards.length) {
                const nextModuleFirstTopic = moduleCards[index + 1].querySelector('.topic');
                if (nextModuleFirstTopic) {
                    nextModuleFirstTopic.classList.remove('locked');
                    nextModuleFirstTopic.querySelector('.topic-status i').className = 'fas fa-play-circle';
                }
            }
        }
    });


    // Update module progress bars
    document.querySelectorAll('.module-card').forEach(module => {
        const topicsInModule = module.querySelectorAll('.topic');
        if (topicsInModule.length === 0) return;

        const completedCount = Array.from(topicsInModule).filter(t => userProgress.completedTopics.has(t.dataset.topic)).length;
        const progressPercentage = (completedCount / topicsInModule.length) * 100;

        module.querySelector('.progress-fill').style.width = `${progressPercentage}%`;
        module.querySelector('.progress-text').textContent = `${Math.round(progressPercentage)}% Complete`;
    });

    // Update progress dashboard
    updateDashboard();
}

/**
 * Updates the statistics on the progress dashboard.
 */
function updateDashboard() {
    document.querySelector('#progress .stat-card:nth-child(1) h3').textContent = userProgress.completedTopics.size;
    document.querySelector('#progress .stat-card:nth-child(2) h3').textContent = userProgress.completedProjects.size;
    document.querySelector('#progress .stat-card:nth-child(3) h3').textContent = userProgress.achievements.size;
    
    const hours = Math.floor(userProgress.timeSpent / 3600);
    const minutes = Math.floor((userProgress.timeSpent % 3600) / 60);
    document.querySelector('#progress .stat-card:nth-child(4) h3').textContent = `${hours}h ${minutes}m`;
}

/**
 * Updates the total time spent on the site.
 */
function updateTimeSpent() {
    const now = Date.now();
    const elapsedSeconds = Math.floor((now - sessionStartTime) / 1000);
    sessionStartTime = now;
    userProgress.timeSpent += elapsedSeconds;
    // We only update the dashboard UI periodically to avoid constant redraws
    if (userProgress.timeSpent % 60 === 0) {
        updateDashboard();
        saveProgress();
    }
}


// --- LOCAL STORAGE ---

/**
 * Saves the user's progress to the browser's local storage.
 */
function saveProgress() {
    const progressToSave = {
        ...userProgress,
        completedTopics: Array.from(userProgress.completedTopics),
        completedProjects: Array.from(userProgress.completedProjects),
        achievements: Array.from(userProgress.achievements),
    };
    localStorage.setItem('mlMasteryProgress', JSON.stringify(progressToSave));
}

/**
 * Loads progress from local storage and initializes the UI.
 */
function loadProgress() {
    const savedProgress = localStorage.getItem('mlMasteryProgress');
    if (savedProgress) {
        const parsedProgress = JSON.parse(savedProgress);
        userProgress = {
            ...parsedProgress,
            completedTopics: new Set(parsedProgress.completedTopics),
            completedProjects: new Set(parsedProgress.completedProjects),
            achievements: new Set(parsedProgress.achievements),
        };
    }
    
    // Initial UI setup based on loaded progress
    // Unlock the very first topic if no progress exists
    const firstTopic = document.querySelector('.topic');
    if (firstTopic) {
        firstTopic.classList.remove('locked');
        firstTopic.querySelector('.topic-status i').className = 'fas fa-play-circle';
    }
    updateUI();
}


// --- SCROLL ANIMATIONS ---

/**
 * Sets up an Intersection Observer to trigger animations on scroll.
 */
function setupIntersectionObserver() {
    const options = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of the item is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, options);

    // Observe all elements that should be animated
    document.querySelectorAll('.module-card, .explore-card, .project-card, .stat-card, .achievement').forEach(el => {
        observer.observe(el);
    });
}

// ----------------------
// Minimal Client Helpers
// ----------------------
const API_BASE = 'http://localhost:3000'; // adjust if backend runs elsewhere

async function uploadFileFromInput(inputId, userId) {
    const input = document.getElementById(inputId);
    if (!input || !input.files || input.files.length === 0) {
        throw new Error('No file selected');
    }
    const file = input.files[0];
    const form = new FormData();
    form.append('file', file);
    if (userId) form.append('userId', userId);

    const res = await fetch(`${API_BASE}/api/upload`, { method: 'POST', body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Upload failed');
    return data;
}

async function sendProgress(userId, topicId, progressPercent = 0, completed = false) {
    const body = { userId, topicId, progressPercent, completed };
    const res = await fetch(`${API_BASE}/api/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    return res.json();
}

async function listUploads() {
    const res = await fetch(`${API_BASE}/api/uploads`);
    if (!res.ok) throw new Error('Failed to list uploads');
    return res.json();
}

// Wire the small UI we added in index.html
document.addEventListener('DOMContentLoaded', () => {
    const uploadBtn = document.getElementById('uploadBtn');
    const listUploadsBtn = document.getElementById('listUploadsBtn');
    const saveProgressBtn = document.getElementById('saveProgressBtn');
    const output = document.getElementById('backendOutput');

    if (uploadBtn) {
        uploadBtn.addEventListener('click', async () => {
            const userId = document.getElementById('userIdInput')?.value || '';
            try {
                output.textContent = 'Uploading...';
                const result = await uploadFileFromInput('uploadInput', userId);
                output.textContent = `Uploaded: ${result.originalName} → ${result.url}`;
            } catch (err) {
                output.textContent = 'Upload error: ' + (err.message || err);
            }
        });
    }

    if (listUploadsBtn) {
        listUploadsBtn.addEventListener('click', async () => {
            try {
                output.textContent = 'Loading uploads...';
                const rows = await listUploads();
                output.textContent = JSON.stringify(rows, null, 2);
            } catch (err) {
                output.textContent = 'List error: ' + (err.message || err);
            }
        });
    }

    if (saveProgressBtn) {
        saveProgressBtn.addEventListener('click', async () => {
            const userId = document.getElementById('userIdInput')?.value;
            const topicId = document.getElementById('topicIdInput')?.value;
            const percent = parseInt(document.getElementById('percentInput')?.value || '0', 10);
            const completed = !!document.getElementById('completedCheckbox')?.checked;

            if (!userId || !topicId) {
                output.textContent = 'Please provide both User ID and Topic ID.';
                return;
            }

            try {
                output.textContent = 'Saving progress...';
                const resp = await sendProgress(userId, topicId, percent, completed);
                output.textContent = JSON.stringify(resp, null, 2);
            } catch (err) {
                output.textContent = 'Save error: ' + (err.message || err);
            }
        });
    }
});

// --- INTERACTIVE STORY ENGINE (EXPANDED) ---

let gameState = {
    chapter: 0,
    hp: 100,
    data: 0,
    level: 'Beginner', // Beginner, Intermediate, Advanced
    gradientInterval: null
};

// The Narrative Database
const storyScenes = [
    // --- LEVEL 1: BEGINNER (Data Fundamentals) ---
    {
        id: 'start',
        level: 'BEGINNER',
        text: "SYSTEM BOOT SEQUENCE... <br>User: Unit 734.<br>Status: Online.<br><br>The Data Lake is contaminated. Before we can build any AI models, we must purify the source. Raw data is messy.",
        visual: '<i class="fas fa-database" style="font-size: 5rem; color: #94d2bd;"></i>',
        choices: [
            { text: "Initialize Data Cleaning", next: 'L1_cleaning_intro' }
        ]
    },
    {
        id: 'L1_cleaning_intro',
        level: 'BEGINNER',
        text: "<strong>Mission:</strong> Remove Outliers.<br>Visual sensors detect corrupt data points (Red) mixed with valid signals (Teal).<br>Rule: Garbage In, Garbage Out. Clean it up.",
        visual: '<i class="fas fa-broom" style="font-size: 5rem; color: #ee9b00;"></i>',
        choices: [
            { text: "Start Filtering Protocol", action: 'startMinigame_cleaning' }
        ]
    },
    {
        id: 'L1_missing_values',
        level: 'BEGINNER',
        text: "Sector cleaned. However, scan reveals <strong>Missing Values</strong> in the 'Age' column of the dataset. We cannot train models with empty voids.<br>How should we handle these nulls?",
        visual: '<i class="fas fa-border-none" style="font-size: 5rem; color: #ec407a;"></i>',
        choices: [
            { text: "Delete all rows with missing data", action: 'bad_choice_delete' },
            { text: "Impute with Mean/Median", next: 'L1_viz_intro' }
        ]
    },
    {
        id: 'L1_viz_intro',
        level: 'BEGINNER',
        text: "Correct. Imputation preserves data volume. <br><br>Now, we must visualize the data to find patterns. We need to see how 'Price' changes relative to 'Size'.",
        visual: '<i class="fas fa-chart-bar" style="font-size: 5rem; color: #0a9396;"></i>',
        choices: [
            { text: "Use a Scatter Plot", next: 'L2_intro' },
            { text: "Use a Pie Chart", action: 'bad_choice_pie' }
        ]
    },

    // --- LEVEL 2: INTERMEDIATE (Supervised Learning) ---
    {
        id: 'L2_intro',
        level: 'INTERMEDIATE',
        text: "<strong>LEVEL UP: INTERMEDIATE</strong><br>Data is clean. We need to predict the mainframe's energy consumption for the next hour to prevent overheating.<br>The target variable is continuous (numerical numbers).",
        visual: '<i class="fas fa-level-up-alt" style="font-size: 5rem; color: #ee9b00;"></i>',
        choices: [
            { text: "Deploy Classification Model", action: 'bad_choice_class' },
            { text: "Deploy Regression Model", next: 'L2_gradient_intro' }
        ]
    },
    {
        id: 'L2_gradient_intro',
        level: 'INTERMEDIATE',
        text: "Regression selected. We are training the model using <strong>Gradient Descent</strong>.<br><br><strong>Mini-game:</strong> We need to minimize the 'Loss' (Error). Stop the optimization parameter at the lowest point of the curve (the center/green zone) to achieve Global Minima.",
        visual: '<i class="fas fa-wave-square" style="font-size: 5rem; color: #ae2012;"></i>',
        choices: [
            { text: "Start Optimization", action: 'startMinigame_gradient' }
        ]
    },
    {
        id: 'L2_evaluation',
        level: 'INTERMEDIATE',
        text: "Model Optimized. Loss is minimal.<br>Now we face a Security Threat. A bot is trying to breach. We trained a Classifier to detect it.<br>The model flagged the bot as 'Safe' (0), but it was actually 'Malicious' (1).",
        visual: '<i class="fas fa-bug" style="font-size: 5rem; color: #ae2012;"></i>',
        choices: [
            { text: "This is a False Positive", action: 'bad_choice_fp' },
            { text: "This is a False Negative", next: 'L3_intro' }
        ]
    },

    // --- LEVEL 3: ADVANCED (Deep Learning) ---
    {
        id: 'L3_intro',
        level: 'ADVANCED',
        text: "<strong>LEVEL UP: ADVANCED</strong><br>Traditional ML is too slow for the new threat. The enemy is using unstructured data (Images).<br>We need to construct a <strong>Neural Network</strong>.",
        visual: '<i class="fas fa-brain" style="font-size: 5rem; color: #f06292;"></i>',
        choices: [
            { text: "Build a Convolutional Neural Network (CNN)", next: 'L3_overfitting' },
            { text: "Build a Recurrent Neural Network (RNN)", action: 'bad_choice_rnn' }
        ]
    },
    {
        id: 'L3_overfitting',
        level: 'ADVANCED',
        text: "CNN Architecture Initialized.<br>WARNING: Training Accuracy is 99%, but Validation Accuracy is only 60%.<br>The model is memorizing the data instead of learning patterns. It is <strong>Overfitting</strong>.",
        visual: '<i class="fas fa-network-wired" style="font-size: 5rem; color: #ae2012;"></i>',
        choices: [
            { text: "Add more layers", action: 'bad_choice_layers' },
            { text: "Apply Dropout & Regularization", next: 'victory' }
        ]
    },

    // --- ENDINGS ---
    {
        id: 'victory',
        level: 'MASTER',
        text: "SYSTEM OPTIMIZED.<br><br>You have successfully:<br>1. Cleaned Data (Preprocessing)<br>2. Minimized Loss (Gradient Descent)<br>3. Built a CNN & Solved Overfitting.<br><br>You are a True ML Master.",
        visual: '<i class="fas fa-crown" style="font-size: 6rem; color: #ffd700; text-shadow: 0 0 20px #ee9b00;"></i>',
        choices: [
            { text: "Reboot Simulation", action: 'resetGame' }
        ]
    },
    {
        id: 'gameover',
        level: 'SYSTEM FAILURE',
        text: "CRITICAL FAILURE.<br>The model failed to converge. The system has crashed.",
        visual: '<i class="fas fa-skull" style="font-size: 5rem; color: #555;"></i>',
        choices: [
            { text: "Try Again", action: 'resetGame' }
        ]
    }
];

function startGame() {
    gameState.chapter = 0;
    gameState.hp = 100;
    gameState.data = 0;
    document.getElementById('player-stats').style.display = 'flex';
    document.getElementById('hp-bar').style.width = '100%';
    renderScene('start');
}

function renderScene(sceneId) {
    const scene = storyScenes.find(s => s.id === sceneId);
    if (!scene) return;

    // Update Visuals
    const visualContainer = document.getElementById('visual-content');
    visualContainer.innerHTML = `
        <div class="level-badge">${scene.level}</div>
        <div>${scene.visual}</div>
    `;

    // Typewriter Text
    const textBox = document.getElementById('story-text');
    textBox.innerHTML = '';
    
    // Simple HTML parsing for typewriter
    textBox.innerHTML = scene.text; 
    
    renderButtons(scene.choices);
}

function renderButtons(choices) {
    const controls = document.getElementById('story-controls');
    controls.innerHTML = ''; 
    
    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'game-btn';
        btn.innerText = choice.text;
        
        btn.onclick = () => {
            handleAction(choice);
        };
        controls.appendChild(btn);
    });
}

function handleAction(choice) {
    if (choice.action === 'resetGame') startGame();
    else if (choice.action === 'gameover') renderScene('gameover');
    else if (choice.action === 'startMinigame_cleaning') startCleaningMinigame();
    else if (choice.action === 'startMinigame_gradient') startGradientMinigame();
    
    // Wrong Answers Logic
    else if (choice.action === 'bad_choice_delete') {
        damagePlayer(20);
        alert("Deleting data reduces model accuracy. We lost valuable information!");
        renderScene('L1_missing_values'); // Retry
    }
    else if (choice.action === 'bad_choice_pie') {
        damagePlayer(10);
        alert("Pie charts are bad for showing correlations. Scatter plots show X vs Y relationships.");
        renderScene('L1_viz_intro');
    }
    else if (choice.action === 'bad_choice_class') {
        damagePlayer(20);
        alert("Classification predicts labels (Cat/Dog). Regression predicts numbers (Energy/Price).");
        renderScene('L2_intro');
    }
    else if (choice.action === 'bad_choice_fp') {
        damagePlayer(20);
        alert("False Positive means we flagged safe as danger. False Negative is missing the danger (the worst case).");
        renderScene('L2_evaluation');
    }
    else if (choice.action === 'bad_choice_rnn') {
        damagePlayer(20);
        alert("RNNs are for text/audio (sequences). CNNs are for images.");
        renderScene('L3_intro');
    }
    else if (choice.action === 'bad_choice_layers') {
        damagePlayer(30);
        alert("Adding layers makes the model MORE complex, increasing overfitting!");
        renderScene('L3_overfitting');
    }
    
    else if (choice.next) {
        renderScene(choice.next);
    }
}

function damagePlayer(amount) {
    gameState.hp -= amount;
    document.getElementById('hp-bar').style.width = `${gameState.hp}%`;
    if (gameState.hp <= 0) renderScene('gameover');
}

// --- MINIGAMES ---

// --- MINIGAME 1: DATA CLEANING (Existing) ---
function startCleaningMinigame() {
    const container = document.getElementById('minigame-container');
    container.style.display = 'block';
    container.innerHTML = '<h3>PURGE RED NODES</h3><p>Time: <span id="timer">8</span>s</p><div id="game-area" style="position:relative; width:100%; height:300px;"></div>';
    
    const gameArea = document.getElementById('game-area');
    let score = 0;
    let time = 8;
    
    for(let k=0; k<15; k++) {
        const dot = document.createElement('div');
        const isBad = Math.random() < 0.5;
        dot.className = `data-point ${isBad ? 'data-bad' : 'data-good'}`;
        dot.style.left = Math.random() * 90 + '%';
        dot.style.top = Math.random() * 90 + '%';
        
        dot.onclick = (e) => {
            if(isBad) {
                score++;
                gameState.data += 10;
                document.getElementById('data-score').innerText = gameState.data;
                e.target.remove();
            } else {
                damagePlayer(10);
                e.target.style.border = "2px solid white"; 
            }
        };
        gameArea.appendChild(dot);
    }

    const timerInterval = setInterval(() => {
        time--;
        const timerEl = document.getElementById('timer');
        if(timerEl) timerEl.innerText = time;
        
        if (time <= 0) {
            clearInterval(timerInterval);
            container.style.display = 'none';
            if (score >= 4) {
                renderScene('L1_missing_values');
            } else {
                damagePlayer(30);
                alert("Cleaning incomplete. Model accuracy compromised.");
                renderScene('L1_missing_values');
            }
        }
    }, 1000);
}

// --- MINIGAME 2: GRADIENT DESCENT (New) ---
function startGradientMinigame() {
    const container = document.getElementById('minigame-container');
    container.style.display = 'flex';
    container.innerHTML = `
        <h3>MINIMIZE LOSS</h3>
        <p>Click 'STOP' when the marker is in the center (Green Zone).</p>
        <div class="gradient-container">
            <div class="gradient-marker" id="g-marker"></div>
        </div>
        <div class="loss-display">LOSS: <span id="loss-val">1.00</span></div>
        <button class="game-btn" id="stop-gradient-btn" style="margin-top:20px;">STOP OPTIMIZER</button>
    `;

    const marker = document.getElementById('g-marker');
    const lossText = document.getElementById('loss-val');
    let position = 0;
    let direction = 1;
    let speed = 2;
    let running = true;

    gameState.gradientInterval = setInterval(() => {
        if(!running) return;

        position += speed * direction;
        if (position >= 95 || position <= 0) direction *= -1;
        
        marker.style.left = position + '%';
        
        // Calculate "Loss" based on distance from center (50)
        let dist = Math.abs(position - 50);
        let loss = (dist / 50).toFixed(4);
        lossText.innerText = loss;
        
        // Color feedback
        if(dist < 10) lossText.style.color = '#0a9396'; // Green
        else lossText.style.color = '#ae2012'; // Red

    }, 20);

    document.getElementById('stop-gradient-btn').onclick = () => {
        running = false;
        clearInterval(gameState.gradientInterval);
        
        let finalPos = parseFloat(marker.style.left);
        let dist = Math.abs(finalPos - 50);

        if (dist < 10) {
            // Success
            lossText.innerHTML += " <br> (OPTIMAL)";
            setTimeout(() => {
                container.style.display = 'none';
                renderScene('L2_evaluation');
            }, 1500);
        } else {
            // Fail
            lossText.innerHTML += " <br> (HIGH ERROR)";
            damagePlayer(30);
            setTimeout(() => {
                container.style.display = 'none';
                alert("Optimization failed. The model has high error.");
                renderScene('L2_evaluation'); // Continue but damaged
            }, 1000);
        }
    };
}