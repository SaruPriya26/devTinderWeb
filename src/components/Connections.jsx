import { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connections";

const Connections = () => {
	const connections = useSelector((store) => store.connections);
	const dispatch = useDispatch();
	const fetchConnections = async () => {
		const res = await axios.get(BASE_URL + "/user/connections", {
			withCredentials: true,
		});
		dispatch(addConnection(res.data.data));
	};

	useEffect(() => {
		fetchConnections();
	}, []);

	if (!connections) return;

	if (connections.length === 0) {
		return <div>No connections found</div>;
	}
	return (
		<div className="justify-center p-4">
			<h1 className="flex justify-center mb-3 text-xl">Connections</h1>
			<div className="flex justify-center">
				{connections.map((connection) => {
					const { _id, firstName, lastName, age, gender, photoUrl, about } =
						connection;
					return (
						<div
							key={connection._id}
							className="bg-neutral flex flex-wrap align-center justify-center p-2"
						>
							<img src={photoUrl} alt="photo" className="w-20 h-20" />
							<div className="flex justify-center">
								<div className="w-50 p-2">
									<h2 className="">{firstName + " " + lastName}</h2>
									<p className="">{age + " " + gender}</p>
									<p className="">{about}</p>
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default Connections;
