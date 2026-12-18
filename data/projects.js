/*
  ADD / EDIT PROJECTS HERE.
  Duplicate one project object, update its fields, and save.
  category must be: "Data Engineering", "Machine Learning", or "Software".
  Set link to your GitHub repository or live demo URL. Leave it empty to show a non-clickable project.
*/
window.PORTFOLIO_PROJECTS = [
  {
    number: "01",
    title: "Azure Lakehouse ELT Pipeline",
    category: "Data Engineering",
    year: "2025",
    description: "An end-to-end Olist e-commerce lakehouse on Azure. ADF ingests source data into Bronze, PySpark transforms and enriches Silver, and Synapse serves dimensional Gold models for analytics.",
    tags: ["Azure Data Factory", "ADLS Gen2", "Databricks", "PySpark", "Synapse"],
    link: "https://github.com/mukutarmanekka/Olist-Azure-Lakehouse-ELT",
    featured: true
  },
  {
    number: "02",
    title: "MetroPulse — Urban Mobility Analytics",
    category: "Data Engineering",
    year: "2026",
    description: "A data platform for exploring NYC taxi mobility patterns, built around a containerized lakehouse-style workflow, Spark processing, object storage and a dimensional warehouse.",
    tags: ["PySpark", "PostgreSQL", "MinIO", "Docker", "Data Quality"],
    link: "https://github.com/mukutarmanekka/MetroPulse"
  },
  {
    number: "03",
    title: "NASA APOD ETL Pipeline",
    category: "Data Engineering",
    year: "2025",
    description: "An automated ETL workflow that collects NASA Astronomy Picture of the Day data, orchestrates processing with Airflow and persists structured records in PostgreSQL.",
    tags: ["Apache Airflow", "PostgreSQL", "Docker", "Python"],
    link: "https://github.com/mukutarmanekka/NASA-APOD-ETL-Pipeline-with-Apache-Airflow"
  },
  {
    number: "04",
    title: "Customer Churn Prediction at Scale",
    category: "Machine Learning",
    year: "2025",
    description: "A Spark ML pipeline on the KKBox dataset with leakage-aware feature engineering and classification experiments to identify customers at risk of churn.",
    tags: ["PySpark", "Spark MLlib", "Feature Engineering", "Classification"],
    link: "https://github.com/mukutarmanekka/Customer-Churn-Prediction-Spark"
  },
  {
    number: "05",
    title: "VeriFacto — Fake News Detection",
    category: "Machine Learning",
    year: "2025",
    description: "A multilingual, evidence-based claim verification system supporting 50+ languages, combining real-time evidence retrieval, vector search, reranking and NLI-based verification.",
    tags: ["Python", "LLMs", "Qdrant", "Evidence Retrieval", "NLI"],
    link: "https://github.com/mukutarmanekka/multilingual-real-time-fake-news-detection"
  },
  {
    number: "06",
    title: "Lightweight Version Control System",
    category: "Software",
    year: "2025",
    description: "A lightweight version control system built in C++, exploring snapshots, content tracking and the core ideas behind source-control workflows.",
    tags: ["C++", "File Systems", "Version Control"],
    link: "https://github.com/mukutarmanekka/VCS"
  },
  {
    number: "07",
    title: "AI Career Guidance",
    category: "Software",
    year: "2024",
    description: "A career guidance application built with Flutter and Firebase, bringing user-facing workflows together with a cloud-backed application layer.",
    tags: ["Flutter", "Firebase", "Application Development"],
    link: ""
  }
];