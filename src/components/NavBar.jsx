import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";
import { Link, useNavigate } from "react-router-dom";

const NavBar = () => {
	const user = useSelector((store) => store.user);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const handleLogout = async () => {
		try {
			const res = await axios.post(
				BASE_URL + "/logout",
				{},
				{ withCredentials: true },
			);
			if (res.status === 200) {
				dispatch(removeUser());
				navigate("/login");
			}
		} catch (err) {
			console.log(err.message);
		}
	};

	return (
		<div className="navbar bg-neutral shadow-sm">
			<div className="flex-1">
				<a className="btn btn-ghost text-xl text-white">DevTinder</a>
			</div>
			{user && (
				<div className="flex gap-2 items-center">
					<p className="text-white">Welcome {user?.firstName}</p>
					<div className="dropdown dropdown-end mx-3">
						<div
							tabIndex={0}
							role="button"
							className="btn btn-ghost btn-circle avatar"
						>
							<div className="w-10 rounded-full">
								<img
									alt="Tailwind CSS Navbar component"
									src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
								/>
							</div>
						</div>
						<ul
							tabIndex="-1"
							className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
						>
							<li>
								<Link to={"/profile"} className="justify-between">
									Profile
								</Link>
							</li>
							<li>
								<Link to={"/connections"} className="justify-between">
									Connections
								</Link>
							</li>
							<li>
								<Link to={"/requests"} className="justify-between">
									Connection Requests
								</Link>
							</li>
							<li>
								<a onClick={() => handleLogout()}>Logout</a>
							</li>
						</ul>
					</div>
				</div>
			)}
		</div>
	);
};

export default NavBar;
