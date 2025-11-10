import React, {Component} from 'react';
import {ADD_SNAP, GET_SNAPS} from "../../../queries";
import {Mutation} from "react-apollo";

class NewSnapForm extends Component {
	state = {
		message: '',
		userId: ''
	};

	onChange = e => {
		this.setState({
			[e.target.name]: e.target.value
		});
	};

	formValidate = () => {
		const {message} = this.state;

		return !message;
	};

	componentDidMount() {
		const {session} = this.props;

		if (session && session.activeUser) {
			this.setState({
				userId: this.props.session.activeUser.id
			});
		}
	}

	onSubmit = (e, addSnap) => {
		e.preventDefault();

		if (!this.formValidate()) {
			this.setState({
				message: ''
			});

			addSnap()
				.then(({data}) => {

				})
		}
	};

	updateCache = (cache, {data: {addSnap}}) => {
		const {snaps} = cache.readQuery({
			query: GET_SNAPS
		});

		cache.writeQuery({
			query: GET_SNAPS,
			data: {
				snaps: [addSnap, ...snaps]
			}
		})
	};

	render() {
		const {session} = this.props;

		const optimisticResponse = {
			__typename: "Mutation",
			addSnap: {
				__typename: "Snap",
				id: Math.round(Math.random() * -200000),
				message: this.state.message,
				createdAt: new Date(),
				user: {
					__typename: "User",
					...session.activeUser
				}
			}
		};

		return (
			<div>
				<Mutation
					mutation={ADD_SNAP}
					variables={{...this.state}}
					//refetchQueries={[{ query: GET_SNAPS }]}
					update={this.updateCache}
					optimisticResponse={optimisticResponse}
				>
					{
						(addSnap, {loading, error}) => (
							<form
								onSubmit={e => {
									this.onSubmit(e, addSnap);
								}}
							>
								<input
									className="add-snap__input"
									type="text"
									name="message"
									value={this.state.message}
									onChange={this.onChange}
									disabled={!(session && session.activeUser)}
									placeholder={session && session.activeUser ? 'add snap' : 'please login for add a new snap!'}/>
							</form>
						)
					}
				</Mutation>
			</div>
		);
	}
}

export default NewSnapForm;
