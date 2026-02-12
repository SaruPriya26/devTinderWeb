import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const Login = () => {
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [emailId, setEmailId] = useState("");
	const [password, setPassword] = useState("");
	const [isLoginForm, setIsLoginForm] = useState(true);
	const [error, setError] = useState(false);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const handleSignUp = async () => {
		try {
			const res = await axios.post(
				BASE_URL + "/signup",
				{
					firstName,
					lastName,
					emailID: emailId,
					password,
				},
				{ withCredentials: true },
			);
			dispatch(addUser(res.data.data));
			navigate("/profile");
		} catch (err) {
			setError(err?.response?.data || "Something went wrong");
		}
	};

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
			setError(err?.response?.data || "Something went wrong");
		}
	};
	return (
		<>
			<div className="card bg-neutral card-border bg-base-100 w-96 flex justify-center align-center m-auto">
				<div className="card-body">
					<h2 className="card-title">{isLoginForm ? "Login" : "Sign Up"}</h2>
					<div>
						{!isLoginForm && (
							<>
								<fieldset className="fieldset">
									<legend className="fieldset-legend">First Name</legend>
									<input
										type="text"
										value={firstName}
										onChange={(e) => setFirstName(e.target.value)}
										className="input"
										placeholder="Type here"
									/>
								</fieldset>
								<fieldset className="fieldset">
									<legend className="fieldset-legend">Last Name</legend>
									<input
										type="text"
										value={lastName}
										onChange={(e) => setLastName(e.target.value)}
										className="input"
										placeholder="Type here"
									/>
								</fieldset>
							</>
						)}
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
					<div className="card-actions justify-center p-3">
						<button
							className="btn btn-primary"
							onClick={() => (isLoginForm ? handleLogin() : handleSignUp())}
						>
							{isLoginForm ? "Login" : "Sign Up"}
						</button>
					</div>
					<p
						className="flex justify-center"
						onClick={() => setIsLoginForm((val) => !val)}
					>
						{isLoginForm
							? "New user? Signup here"
							: "Exsiting User. Login here"}
					</p>
				</div>
			</div>
		</>
	);
};

export default Login;
