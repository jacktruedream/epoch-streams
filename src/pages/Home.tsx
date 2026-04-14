import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div>
			<h1>Epoch Streams</h1>

			<p>
				Programmable, second-by-second micro-streaming payment contracts for
				automated payroll and SaaS subscriptions on Soroban. This starter keeps
				the scaffold functional while the repo evolves toward stream
				cancellation, top-ups, and precision-safe token distribution.{" "}
				<Link
					to="https://github.com/jacktruedream/epoch-streams"
					className="Link Link--primary"
					target="_blank"
				>
					View repository
				</Link>
			</p>
		</div>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				Scaffold Modules
			</h2>

			<p>
				<strong>Guess The Number:</strong> The demo contract stays available so
				you can verify the UI, generated client plumbing, and local explorer
				behavior while Epoch Streams features are added.{" "}
				<Link
					to="https://developers.stellar.org/docs/build/smart-contracts"
					className="Link Link--primary"
					target="_blank"
				>
					Soroban docs
				</Link>{" "}
				using an automatically generated contract client.
			</p>

			<GuessTheNumber />

			<p>Or take a look at other sample contracts to get you started:</p>

			<nav>
				<Link to="https://github.com/OpenZeppelin/stellar-contracts/tree/main/examples">
					<Button variant="tertiary" size="md">
						OpenZeppelin sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
				<Link to="https://github.com/stellar/soroban-examples">
					<Button variant="tertiary" size="md">
						Soroban sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
			</nav>
		</Card>

		<Card>
			<h2>
				<Icon.Code02 size="lg" />
				Build the Stream Engine
			</h2>

			<ol>
				<li>
					Add stream logic and helpers under <code>/contracts</code> and
					<code>/src/contracts</code>
				</li>
				<li>
					Run <code>npm start</code> to keep the frontend and generated clients
					in sync
				</li>
				<li>
					Use the local explorer to validate balances, assumptions, and state
					transitions
				</li>
				<li>
					Keep changes small so stream cancellation, top-ups, and math fixes stay
					testable
				</li>
			</ol>

			<p>
				Use the existing explorers for debugging while the core streaming
				contracts land.{" "}
				<Link to="/debug" className="Link Link--primary">
					Open the Contract Explorer
				</Link>
				<br />
				<Link to={labPrefix()} className="Link Link--primary">
					Open the Transaction Explorer
				</Link>
				<br />
				Review the{" "}
				<Link
					to="https://developers.stellar.org/docs/build/smart-contracts"
					className="Link Link--primary"
				>
					Soroban contract docs
				</Link>
			</p>
		</Card>

		<section>
			<Card>
				<Icon.Code02 size="lg" />
				<p>
					Invoke your smart contract using the{" "}
					<Link to="/debug" className="Link Link--primary">
						Contract Explorer
					</Link>
				</p>
			</Card>

			<Card>
				<Icon.SearchLg size="lg" />
				<p>
					Browse your local transactions with the{" "}
					<Link to={labPrefix()} className="Link Link--primary">
						Transaction Explorer
					</Link>
				</p>
			</Card>
		</section>
	</div>
)

export default Home
