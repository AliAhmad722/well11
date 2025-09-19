export default function Page() {
  const aiSkills = [
    { title: "1. Python Programming", text: "AI aur Machine Learning ke liye Python sabse zyada use hoti hai." },
    { title: "2. Data Analysis", text: "Data ko clean, analyze aur interpret karna AI ki buniyad hai." },
    { title: "3. Machine Learning", text: "Supervised aur unsupervised learning ke algorithms seekhna zaroori hai." },
    { title: "4. Deep Learning", text: "Neural networks aur frameworks jaise TensorFlow, PyTorch par kaam karna." },
    { title: "5. Mathematics & Statistics", text: "Linear algebra, probability aur calculus AI ke liye must-have hai." },
    { title: "6. Natural Language Processing (NLP)", text: "Chatbots, translations aur text analysis ke liye NLP skills chahiye." },
    { title: "7. Computer Vision", text: "Image aur video analysis ke liye OpenCV aur CNNs seekhna." },
    { title: "8. Problem Solving", text: "AI me problem ko breakdown karke logical solution design karna zaroori hai." },
    { title: "9. Cloud Platforms", text: "AWS, GCP ya Azure par AI models deploy karna ek demanded skill hai." },
    { title: "10. Communication Skills", text: "AI concepts ko simple shabdon me samjhana aur teamwork ke liye effective communication important hai." }
  ];

  return (
    <main>
      <header>
        <h1>🤖 Top 10 AI Skills</h1>
        <p>Artificial Intelligence me expert banne ke liye yeh skills zaroori hain</p>
      </header>

      <section>
        {aiSkills.map(skill => (
          <article key={skill.title}>
            <h2>{skill.title}</h2>
            <p>{skill.text}</p>
          </article>
        ))}
      </section>

      <footer>
        <p>© 2025 Learn AI — Build your future with Artificial Intelligence.</p>
      </footer>
    </main>
  );
}
