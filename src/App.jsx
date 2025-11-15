import { useState } from 'react';
import BookmarkForm from './components/BookmarkForm';
import Footer from './components/Footer';
import Header from './components/Header';
import NoResults from './components/NoResults';
import PasswordCard from './components/PasswordCard';
import SearchFilter from './components/SearchFilter';

// Sample password data with timestamps for sorting
const initialPasswordData = [
	{
		website: 'Facebook',
		category: 'Social',
		username: 'john.doe@email.com',
		password: 'password123',
		initials: 'Fb',
		bgColor: 'bg-blue-500/10',
		textColor: 'text-blue-400',
		createdAt: new Date('2024-01-15'),
	},
	{
		website: 'YouTube',
		category: 'Video',
		username: 'myaccount',
		password: 'youtube456',
		initials: 'Yt',
		bgColor: 'bg-red-500/10',
		textColor: 'text-red-400',
		createdAt: new Date('2024-02-20'),
	},
	{
		website: 'Dribbble',
		category: 'Design',
		username: 'designer_pro',
		password: 'dribbble789',
		initials: 'Db',
		bgColor: 'bg-pink-500/10',
		textColor: 'text-pink-300',
		createdAt: new Date('2024-03-10'),
	},
	{
		website: 'Twitch',
		category: 'Streaming',
		username: 'streamer_123',
		password: 'twitch012',
		initials: 'Tw',
		bgColor: 'bg-purple-500/10',
		textColor: 'text-purple-300',
		createdAt: new Date('2024-01-25'),
	},
	{
		website: 'GitHub',
		category: 'Productivity',
		username: 'devuser',
		password: 'github345',
		initials: 'Gh',
		bgColor: 'bg-neutral-500/10',
		textColor: 'text-neutral-300',
		createdAt: new Date('2024-02-15'),
	},
	{
		website: 'Netflix',
		category: 'Entertainment',
		username: 'user@email.com',
		password: 'netflix678',
		initials: 'Nx',
		bgColor: 'bg-red-600/10',
		textColor: 'text-red-400',
		createdAt: new Date('2024-01-10'),
	},
	{
		website: 'Amazon',
		category: 'Shopping',
		username: 'shopper@email.com',
		password: 'amazon901',
		initials: 'Am',
		bgColor: 'bg-yellow-500/10',
		textColor: 'text-yellow-400',
		createdAt: new Date('2024-03-05'),
	},
	{
		website: 'Spotify',
		category: 'Music',
		username: 'musiclover',
		password: 'spotify234',
		initials: 'Sp',
		bgColor: 'bg-green-500/10',
		textColor: 'text-green-400',
		createdAt: new Date('2024-02-28'),
	},
];

// Function to get color class based on category
function getColorClass(category) {
	const colorMap = {
		Social: { bg: 'bg-blue-500/10', text: 'text-blue-400' },
		Video: { bg: 'bg-red-500/10', text: 'text-red-400' },
		Design: { bg: 'bg-pink-500/10', text: 'text-pink-300' },
		Streaming: { bg: 'bg-purple-500/10', text: 'text-purple-300' },
		Productivity: { bg: 'bg-neutral-500/10', text: 'text-neutral-300' },
		Entertainment: { bg: 'bg-red-600/10', text: 'text-red-400' },
		Shopping: { bg: 'bg-yellow-500/10', text: 'text-yellow-400' },
		Music: { bg: 'bg-green-500/10', text: 'text-green-400' },
	};
	return colorMap[category] || { bg: 'bg-gray-500/10', text: 'text-gray-400' };
}

function App() {
	const [passwordData, setPasswordData] = useState(initialPasswordData);
	const [searchTerm, setSearchTerm] = useState('');
	const [sortBy, setSortBy] = useState('newest');

	// Function to add new bookmark
	const handleAddBookmark = (bookmarkData) => {
		const { websiteUrl, category, username, password } = bookmarkData;

		const urlWithoutProtocol = websiteUrl.replace(/^https?:\/\//, '');
		const domain = urlWithoutProtocol.split('/')[0];
		const domainParts = domain.split('.');

		let websiteName = domainParts[0];
		if (domainParts[0] === 'www' && domainParts.length > 1) {
			websiteName = domainParts[1];
		}

		const initials = websiteName.substring(0, 2).toUpperCase();

		// Get color classes based on category
		const colorClass = getColorClass(category);

		const newBookmark = {
			website: websiteName.charAt(0).toUpperCase() + websiteName.slice(1),
			category: category,
			username: username,
			password: password,
			initials: initials,
			bgColor: colorClass.bg,
			textColor: colorClass.text,
			createdAt: new Date(), 
		};

		setPasswordData((prevData) => [...prevData, newBookmark]);
	};

	// Sort function
	const sortPasswordData = (data) => {
		const sortedData = [...data];

		switch (sortBy) {
			case 'newest':
				return sortedData.sort((a, b) => b.createdAt - a.createdAt);
			case 'oldest':
				return sortedData.sort((a, b) => a.createdAt - b.createdAt);
			case 'name-asc':
				return sortedData.sort((a, b) =>
					a.website.localeCompare(b.website)
				);
			case 'name-desc':
				return sortedData.sort((a, b) =>
					b.website.localeCompare(a.website)
				);
			default:
				return sortedData;
		}
	};

	// Filter password cards 
	const filteredPasswordData = passwordData.filter((card) => {
		const searchLower = searchTerm.toLowerCase();
		return (
			card.website.toLowerCase().includes(searchLower) ||
			card.category.toLowerCase().includes(searchLower) ||
			card.username.toLowerCase().includes(searchLower) ||
			(card.website + '.com').toLowerCase().includes(searchLower)
		);
	});

	// Sorting
	const sortedAndFilteredData = sortPasswordData(filteredPasswordData);

	return (
		<div className='min-h-screen bg-neutral-900 text-white'>
			<Header />
			<BookmarkForm onAddBookmark={handleAddBookmark} />

			<main className='p-8'>
				<div className='max-w-7xl mx-auto space-y-10 px-4'>
					<SearchFilter
						searchTerm={searchTerm}
						setSearchTerm={setSearchTerm}
						sortBy={sortBy}
						setSortBy={setSortBy}
					/>

					{searchTerm && sortedAndFilteredData.length === 0 ? (
						<NoResults searchTerm={searchTerm} />
					) : (
						<div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>
							{sortedAndFilteredData.map((card, index) => (
								<PasswordCard
									key={index}
									website={card.website}
									category={card.category}
									username={card.username}
									password={card.password}
									initials={card.initials}
									bgColor={card.bgColor}
									textColor={card.textColor}
								/>
							))}
						</div>
					)}
				</div>
			</main>

			<Footer />
		</div>
	);
}

export default App;
