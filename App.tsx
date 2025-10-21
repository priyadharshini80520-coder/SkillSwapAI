import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './components/HomePage';
import DashboardPage from './components/DashboardPage';
import ProfilePage from './components/ProfilePage';
import LoginPage from './components/LoginPage';
import SignUpPage, { SignUpData } from './components/SignUpPage';
import ExplorePage from './components/ExplorePage';
import Chatbot from './components/Chatbot';
import { getChatbotResponse } from './services/chatbotService';
import { MessageIcon } from './components/icons';
import { User, Booking, Message, Skill, SkillLevel, ChatMessage, Review } from './types';
import { MOCK_USERS, MOCK_BOOKINGS, MOCK_MESSAGES, PREDEFINED_SKILLS } from './constants';
import SessionRoomPage from './components/SessionRoomPage';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [allUsers, setAllUsers] = useState<User[]>(() => {
        const savedUsers = localStorage.getItem('allUsers');
        try {
            if (savedUsers) {
                const parsedUsers = JSON.parse(savedUsers);
                if (Array.isArray(parsedUsers) && parsedUsers.length > 0) return parsedUsers;
            }
        } catch (e) { console.error("Failed to parse users from localStorage", e); }
        return MOCK_USERS;
    });

    const [bookings, setBookings] = useState<Booking[]>(() => {
        const savedBookings = localStorage.getItem('bookings');
        try {
            if (savedBookings) {
                const parsedBookings = JSON.parse(savedBookings);
                if (Array.isArray(parsedBookings)) return parsedBookings;
            }
        } catch (e) { console.error("Failed to parse bookings from localStorage", e); }
        return MOCK_BOOKINGS;
    });

    const [messages, setMessages] = useState<Message[]>(() => {
        const savedMessages = localStorage.getItem('messages');
        try {
            if (savedMessages) {
                const parsedMessages = JSON.parse(savedMessages);
                if (Array.isArray(parsedMessages)) return parsedMessages;
            }
        } catch (e) { console.error("Failed to parse messages from localStorage", e); }
        return MOCK_MESSAGES;
    });
    
    // Chatbot state
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);
    const [isBotTyping, setIsBotTyping] = useState(false);
    const [chatbotMessages, setChatbotMessages] = useState<ChatMessage[]>([
        { role: 'model', text: 'Hello! I am the SkillSwap AI assistant. How can I help you today?' }
    ]);

    useEffect(() => {
        if (currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        } else {
            localStorage.removeItem('currentUser');
        }
    }, [currentUser]);

    useEffect(() => {
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
    }, [allUsers]);

    useEffect(() => {
        localStorage.setItem('bookings', JSON.stringify(bookings));
    }, [bookings]);
    
    useEffect(() => {
        localStorage.setItem('messages', JSON.stringify(messages));
    }, [messages]);


    const handleLogin = (user: User) => {
        setCurrentUser(user);
    };

    const handleLogout = () => {
        setCurrentUser(null);
    };

    const handleSignUp = (newUserData: SignUpData) => {
        const { name, email, bio, skillsOffered: skillsOfferedStr, skillsWanted: skillsWantedStr } = newUserData;
        const newId = allUsers.length > 0 ? Math.max(...allUsers.map(u => u.id)) + 1 : 1;
        
        const skillsOffered: Skill[] = skillsOfferedStr.split(',').map(s => s.trim()).filter(Boolean).map((skillName, index) => {
            const predefinedSkill = PREDEFINED_SKILLS.find(ps => ps.name.toLowerCase() === skillName.toLowerCase());
            return {
                id: Date.now() + index,
                name: skillName,
                category: predefinedSkill ? predefinedSkill.category : 'General',
                level: SkillLevel.Intermediate,
                description: `Proficient in ${skillName}.`
            };
        });
            
        const skillsWanted: string[] = skillsWantedStr.split(',').map(s => s.trim()).filter(Boolean);

        const newUserObject: User = {
            id: newId, name, email, bio,
            profilePic: `https://picsum.photos/seed/${name.split(' ')[0]}/200/200`,
            skillsOffered, skillsWanted, reviews: [],
        };
        setAllUsers(prev => [...prev, newUserObject]);
        setCurrentUser(newUserObject);
    };

    const handleUpdateBookingStatus = (bookingId: number, status: Booking['status']) => {
        setBookings(prevBookings => prevBookings.map(b => b.id === bookingId ? { ...b, status } : b));
    };
    
    const handleConfirmPayment = (bookingId: number) => {
        setBookings(prevBookings => prevBookings.map(b => b.id === bookingId ? { ...b, status: 'Accepted' } : b));
    };

    const handleAddBooking = (newBooking: Omit<Booking, 'id'>) => {
        setBookings(prevBookings => [...prevBookings, { ...newBooking, id: Date.now() }]);
    };
    
    const handleAddMessage = (newMessage: Omit<Message, 'id' | 'timestamp'>) => {
        setMessages(prevMessages => [...prevMessages, {
             ...newMessage, 
             id: Date.now(), 
             timestamp: new Date().toISOString() 
        }]);
    };

    const handleAddReview = (reviewedUserId: number, reviewerId: number, rating: number, comment: string) => {
        setAllUsers(prevUsers => {
            return prevUsers.map(user => {
                if (user.id === reviewedUserId) {
                    const newReview: Review = {
                        id: Date.now(),
                        reviewerId: reviewerId,
                        rating: rating,
                        comment: comment,
                        date: new Date().toISOString().split('T')[0],
                    };
                    return { ...user, reviews: [...user.reviews, newReview] };
                }
                return user;
            });
        });
    };

    const handleToggleChatbot = () => setIsChatbotOpen(prev => !prev);

    const handleSendChatMessage = async (userMessage: string) => {
        const newUserMessage: ChatMessage = { role: 'user', text: userMessage };
        setChatbotMessages(prev => [...prev, newUserMessage]);
        setIsBotTyping(true);

        try {
            const botResponseText = await getChatbotResponse([...chatbotMessages, newUserMessage]);
            setChatbotMessages(prev => [...prev, { role: 'model', text: botResponseText }]);
        } catch (error) {
            console.error("Failed to get chatbot response:", error);
            setChatbotMessages(prev => [...prev, { role: 'model', text: "Sorry, something went wrong. Please try again." }]);
        } finally {
            setIsBotTyping(false);
        }
    };

    const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
        return currentUser ? children : <Navigate to="/login" />;
    };

    return (
        <BrowserRouter>
            <div className="flex flex-col min-h-screen bg-light-bg">
                <Header currentUser={currentUser} onLogout={handleLogout} />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/login" element={!currentUser ? <LoginPage onLogin={handleLogin} allUsers={allUsers} /> : <Navigate to="/dashboard" />} />
                        <Route path="/signup" element={!currentUser ? <SignUpPage onSignUp={handleSignUp} allUsers={allUsers} /> : <Navigate to="/dashboard" />} />
                        
                        <Route path="/" element={<HomePage />} />
                        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage currentUser={currentUser!} bookings={bookings} onUpdateBookingStatus={handleUpdateBookingStatus} onConfirmPayment={handleConfirmPayment} allUsers={allUsers} /></ProtectedRoute>} />
                        <Route path="/profile/:userId" element={<ProtectedRoute><ProfilePage currentUser={currentUser!} allUsers={allUsers} allMessages={messages} onAddBooking={handleAddBooking} onAddMessage={handleAddMessage} /></ProtectedRoute>} />
                        <Route path="/session/:bookingId" element={<ProtectedRoute><SessionRoomPage currentUser={currentUser!} allUsers={allUsers} bookings={bookings} onAddReview={handleAddReview} /></ProtectedRoute>} />
                        <Route path="/explore" element={<ProtectedRoute><ExplorePage currentUser={currentUser!} allUsers={allUsers} /></ProtectedRoute>} />
                        
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>
                {currentUser && (
                    <>
                        <Chatbot isOpen={isChatbotOpen} onClose={handleToggleChatbot} messages={chatbotMessages} onSendMessage={handleSendChatMessage} isBotTyping={isBotTyping} />
                        <button onClick={handleToggleChatbot} className="fixed bottom-5 right-5 sm:right-10 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary z-50 transition-transform duration-200 ease-in-out hover:scale-110" title="Chat with AI Assistant" aria-label="Open chat assistant">
                           <MessageIcon className="h-6 w-6" />
                        </button>
                    </>
                )}
            </div>
        </BrowserRouter>
    );
};

export default App;