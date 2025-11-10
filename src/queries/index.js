const { gql } = require("apollo-boost");

// user mutations

export const CREATE_USER = gql`
	mutation($username: String!, $password: String!) {
		addUser(input: { username: $username, password: $password }) {
			token
		}
	}
`;

export const SIGNIN_USER = gql`
	mutation($username: String! $password: String!){
		signIn(input: {
			username: $username
			password: $password
		}){
			token
		}
	}
`;

export const GET_ACTIVE_USER = gql`
	query{
		activeUser{
			id
			username
			createdAt
			snaps{
				message
				createdAt
			}
		}
	}
`;

// Homepage
export const GET_SNAPS = gql`
	query{
		snaps{
			id
			message
			createdAt
			user{
				id
				username
			}
		}
	}
`;

export const ADD_SNAP = gql`
	mutation($message: String! $userId: ID!){
		addSnap(input: {
			message: $message
			userId: $userId
		}){
			id
			message
			createdAt
			user{
				id
				username
			}
		}
	}
`;

// subscriptions

export const USER_CREATED = gql`
	subscription{
		user{
			id
			username
		}
	}
`;

export const SNAP_CREATED = gql`
	subscription($userId: ID){
		snap(userId: $userId){
			id
			message
			createdAt
			user{
				id
				username
			}
		}
	}
`;