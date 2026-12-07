import React from "react";
import Navbar from './components/Navbar/Navbar'
import News from "./components/News/News";
import { BrowserRouter, Route, Routes } from "react-router-dom";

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
				</BrowserRouter>
			</div>
		</>
	);
}

export default App;