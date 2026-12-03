import { useState, useEffect } from 'react'
import './App.css'
import { TopStories } from './components/categories/TopStories';
import NavBar from './components/Navbar/Navbar'

function App() {
  const [news, setNews] = useState([])
  const [currentTopStory, setCurrentTopStory] = useState({
    title: "",
    description: "",
    author: "",
    datePublished: "",
    urlImage: "",
    content: "",
  });
  

  const getStories = async () => {
    const date = new Date();
    date.setDate(date.getDate() - 1)
    const fiveDays = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
 
    // Implementation for fetching news by category
    const url = `https://newsapi.org/v2/everything?q=apple&from=${fiveDays}&language=en&sortBy=popularity&apiKey=8b40a1c50f7249f5ac122a35e0d6ffda`
    
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to create the request ${response.status}`)
    }

    const data = await response.json()  
    const articles = data.articles ?? []
    setNews(articles)

    if (articles.length > 0) {
      const top = articles[0]

      setCurrentTopStory({
        title: top.title ?? "",
        description: top.description ?? "",
        url: top.url ?? "",
        imageUrl: top.urlToImage ?? "",
        publishedAt: top.publishedAt ?? "",
        sourceName: top.source?.name ?? ""
      })
    }

  }

  useEffect(() => {
    getStories()
  }, [])


  return (
    <div className="App">

        <NavBar />

        {/* <TopStories story={currentTopStory} /> */}

      <main>
        {news.map((article) => {
          const story = {
            title: article.title,
            description: article.description,
            author: article.author,
            datePublished: article.publishedAt,
            urlImage: article.urlToImage
          };
          return <TopStories key={article.url} story={story} />;
        })}
      </main>

    </div>
  )
}

export default App
