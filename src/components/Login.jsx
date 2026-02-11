import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const Login = () => {
	const [emailId, setEmailId] = useState("saru@gmail.com");
	const [password, setPassword] = useState("Saru@123");
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const handleLogin = async () => {
		try {
			const res = await axios.post(
				BASE_URL + "/login",
				{
					emailID: emailId,
					password: password,
				},
				{
					withCredentials: true,
				},
			);
			dispatch(addUser(res.data));
			return navigate("/");
		} catch (err) {
			if (err.status === 401) {
				navigate("/login");
			}
			console.log(err.message);
		}
	};
	return (
		<div className="card card-border bg-base-100 w-96 flex justify-center align-center m-auto">
			<div className="card-body">
				<h2 className="card-title">Login</h2>
				<div>
					<fieldset className="fieldset">
						<legend className="fieldset-legend">Email Id</legend>
						<input
							type="text"
							value={emailId}
							onChange={(e) => setEmailId(e.target.value)}
							className="input"
							placeholder="Type here"
						/>
					</fieldset>
					<fieldset className="fieldset">
						<legend className="fieldset-legend">Password</legend>
						<input
							type="text"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className="input"
							placeholder="Type here"
						/>
					</fieldset>
				</div>
				<div className="card-actions justify-end">
					<button className="btn btn-primary" onClick={() => handleLogin()}>
						Login
					</button>
				</div>
			</div>
		</div>
	);
};

export default Login;
