import React from 'react';
import { useParams } from 'react-router';

const SeeDetailsCard = () => {

	const {id} = useParams()

	return (
		<div>
			<h1>Hello From SeeDetails {id}</h1>
		</div>
	);
};

export default SeeDetailsCard;