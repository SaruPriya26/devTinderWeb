import { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
	const [firstName, setFirstName] = useState(user?.firstName || "");
	const [lastName, setLastName] = useState(user?.lastName || "");
	const [age, setAge] = useState(user?.age || "");
	const [gender, setGender] = useState(user?.gender || "");
	const [about, setAbout] = useState(user?.about || "");
	const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || "");
	const [error, setError] = useState(false);
	const [showToast, setShowToast] = useState(false);
	const dispatch = useDispatch();

	const handleSave = async () => {
		try {
			const res = await axios.patch(
				BASE_URL + "/profile/edit",
				{
					firstName,
					lastName,
					age,
					gender,
					photoUrl,
					about,
				},
				{ withCredentials: true },
			);
			dispatch(addUser(res.data.data));
			setShowToast(true);
			setTimeout(() => {
				setShowToast(false);
			}, 3000);
		} catch (err) {
			setError(err.response.data);
		}
	};
	return (
		<>
			<div className="card bg-neutral card-border bg-base-100 w-96 flex justify-center align-center mr-10">
				<div className="card-body">
					<h2 className="card-title">Edit Profile</h2>
					<div>
						<fieldset className="fieldset">
							<legend className="fieldset-legend">FirstName</legend>
							<input
								type="text"
								value={firstName}
								onChange={(e) => setFirstName(e.target.value)}
								className="input"
								placeholder="Type here"
							/>
						</fieldset>
						<fieldset className="fieldset">
							<legend className="fieldset-legend">LastName</legend>
							<input
								type="text"
								value={lastName}
								onChange={(e) => setLastName(e.target.value)}
								className="input"
								placeholder="Type here"
							/>
						</fieldset>
						<fieldset className="fieldset">
							<legend className="fieldset-legend">PhotoUrl</legend>
							<input
								type="text"
								value={photoUrl}
								onChange={(e) => setPhotoUrl(e.target.value)}
								className="input"
								placeholder="Type here"
							/>
						</fieldset>
						<fieldset className="fieldset">
							<legend className="fieldset-legend">Age</legend>
							<input
								type="text"
								value={age}
								onChange={(e) => setAge(e.target.value)}
								className="input"
								placeholder="Type here"
							/>
						</fieldset>
						<fieldset className="fieldset">
							<legend className="fieldset-legend">Gender</legend>

							<select
								className="select select-bordered w-52"
								value={gender}
								onChange={(e) => setGender(e.target.value)}
							>
								<option value="">Select</option>
								<option value="male">Male</option>
								<option value="female">Female</option>
								<option value="others">Others</option>
							</select>
						</fieldset>
						<fieldset className="fieldset">
							<legend className="fieldset-legend">About</legend>
							<textarea
								value={user?.about}
								onChange={(e) => setAbout(e.target.value)}
								className="textarea"
								placeholder="Bio"
							></textarea>
						</fieldset>
					</div>
					{error && <p>{error}</p>}
					<div className="card-actions justify-end">
						<button className="btn btn-primary" onClick={() => handleSave()}>
							Save Profile
						</button>
					</div>
				</div>
			</div>
			<UserCard user={{ firstName, lastName, age, gender, photoUrl, about }} />
			{showToast && (
				<div className="toast toast-top toast-center">
					<div className="alert alert-success">
						<span>Profile updated successfully.</span>
					</div>
				</div>
			)}
		</>
	);
};

export default EditProfile;
