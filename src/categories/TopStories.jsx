export function TopStories({ story }) {
    if(!story.title) {
        return null
    }

    const publishedDate = story.datePublished ? new Date(story.datePublished).toLocaleDateString() : "Unknown date"

  return (
    <article className="top-stories">
        <h2>Top Stories</h2>
        <div className="story-image">
            {story.urlImage ? (
            <img src={story.urlImage} alt={story.title} />
        ) : null }
        </div>
        
        <div className="story-details">
            <h3>{story.title}</h3>
            <p>{story.description}</p>
            <p><strong>Author:</strong> {story.author || "Unknown author"}</p>
            <p><strong>Date Published:</strong> {publishedDate}</p>
        </div>

    </article>  
    
    )
    }
