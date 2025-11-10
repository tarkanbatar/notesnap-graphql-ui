import React from 'react';
import TimeAgo from "react-timeago";

const SnapListItem = ({ snap }) => {
	const createdAtDate = snap.createdAt ? new Date(parseInt(snap.createdAt)) : null;
	
	return (
		<li className={snap.id < 0 ? 'optimistic' : ''}>
			<div className="title">
				<span className="username">@{snap.user.username} </span>
				{snap.message}
			</div>
			<div className="date">
				<span>
					{snap.id < 0 ? 'sending...' : (
						createdAtDate ? <TimeAgo date={createdAtDate}/> : 'No date'
					)}
				</span>
			</div>
		</li>
	);
};

export default SnapListItem;