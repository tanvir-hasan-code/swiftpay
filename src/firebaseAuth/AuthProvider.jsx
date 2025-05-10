import React from 'react';
import { AuthContext } from './AuthContext';

const AuthProvider = ({children}) => {

	const userInfo = {
		name: 'Tanvir Hasan',
		email:'tanvir@gmail.com'
	}


	return (
		<div>
			<AuthContext value={userInfo}>
				{children}
			</AuthContext>
		</div>
	);
};

export default AuthProvider;