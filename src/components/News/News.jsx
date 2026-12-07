import { React, useState, useEffect } from "react";
import NewsItem from "./NewsItem";
import InfiniteScroll from "react-infinite-scroll-component";
import { useLocation, useParams } from "react-router";

function News(props) {
	let [articles, setArticles] = useState([]);
	let [totalResults, setTotalResults] = useState(0);
	let [page, setPage] = useState(1);

	let resultNews = async () => {

		const date = new Date();
		date.setDate(date.getDate() - 1)
		const fiveDays = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`

		const url = `https://newsapi.org/v2/everything?q=Apple&from=${fiveDays}&sortBy=popularity&language=en&apiKey=8b40a1c50f7249f5ac122a35e0d6ffda`;
		let data = await fetch(url);
		let parsedData = await data.json();
		setArticles(parsedData.articles);
		setTotalResults(parsedData.totalResults);
	};

	const location = useLocation()

	useEffect(() => {
		// resultNews();
	
		fetchData()
	}, [location]);

	let fetchData = async () => {
		const date = new Date();
		date.setDate(date.getDate() - 1)
		const fiveDays = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`

		const url1 = `https://newsapi.org/v2/everything?q=${location.pathname.split('/')[1] ?? "general"}&language=en&apiKey=8b40a1c50f7249f5ac122a35e0d6ffda`
		setPage(page + 1);
		let data = await fetch(url1);
		let parsedData = await data.json();
		setArticles(parsedData.articles);
	};
	console.log(location.pathname.split("/"));
	
	return (
		<InfiniteScroll
			
			dataLength={articles.length}
			next={fetchData}
			hasMore={
				articles.length < totalResults
			}
			loader={
				<h4 className="text-center">
					Loading...
				</h4>}
			endMessage={
				<p style={{ textAlign: "center" }}>
					<b>Yay! You have seen it all</b>
				</p>
			}
		>
			<div className="container my-3">
				<div className="row">
					{articles.map((element) => {
						let key = 0;
						return (
							<div className="col-md-4" key={crypto.randomUUID()}>
								<NewsItem
									sourceName={element.source.name}
									title={element.title}
									desc={element.description}
									imageURL=
									{element.urlToImage ?
										element.urlToImage :
										Image}
									newsUrl={element.url}
								/>
							</div>
						);
					})}
				</div>
			</div>
		</InfiniteScroll>
	);
}

export default News;