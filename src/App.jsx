import React from "react";
import Navbar from './components/Navbar/Navbar'
import News from "./components/News/News";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/footer/Footer"

function App() {
	return (
		<>
			<div className="App">
				<BrowserRouter>
					<Navbar />

					<div className="container">
						<div className="row">
							<div className="col-md">
								<Routes>
									<Route
										path="/:category?"
										element={
											<News key="general"
											/>}
									/>
								</Routes>
							</div>
						</div>
					</div>

					<Footer />

				</BrowserRouter>
			</div>
		</>
	);
}

export default App;