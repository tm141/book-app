import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Star, BookOpen, Plus } from "lucide-react";
import api from "@/services/api";
import HeaderNav from "@/components/HeaderNav";
import BottomNav from "@/components/BottomNav";

interface BookDetail {
    id: number;
    title: string;
    author: string;
    cover: string;
    rating: number;
    pages: number;
    genre: string;
    status: 'read' | 'reading' | 'want-to-read';
}

const BookDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [bookDetail, setBookDetail] = useState<BookDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<String | null>(null);
    const navigate = useNavigate();
    const [activeTab] = useState('library');

    useEffect(() => {

        if (!id) {
            setError('Invalid book id');
            setLoading(false);
            return;
        }

        const fetchBookDetail = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await api.get<BookDetail>(`/api/books/${id}`);
                setBookDetail(response.data);
            } catch (err) {
                setBookDetail(null);
                setError('Book not found or failed to load.');
            } finally {
                setLoading(false);
            }
        };

        fetchBookDetail();
    }, [id])


    const handleTabChange = (tab: string) => {
        navigate("/", { state: { activeTab: tab } });
    };

    const handleReadBook = async () => {
        const id = bookDetail?.id;
        if (!id) return;
        try {
            await api.put(`/api/books/${id}`, { status: 'reading' });
            setBookDetail({ ...bookDetail, status: 'reading' });
        } catch (err) {
            console.error('Error updating book status:', err);
        }
    };

    const handleAddToLibrary = async () => {
        const id = bookDetail?.id;
        if (!id) return;
        try {
            await api.put(`/api/books/${id}`, { status: 'want-to-read' });
            setBookDetail({ ...bookDetail, status: 'want-to-read' });
        } catch (err) {
            console.error('Error updating book status:', err);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
                <HeaderNav activeTab='Book Details' />
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                </div>

                <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
                <HeaderNav activeTab='Book Details' />
                <p className="text-red-500" style={{ textAlign: 'center', marginTop: '25px' }}>{error}</p>
                <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
            <HeaderNav activeTab='Book Details' />
            <main className="px-4 py-6 pb-10">
                {/* Top bar */}
                {/* Loading / error — center these in the same shell */}
                {/* {loading && <p className="text-center text-gray-500">Loading…</p>} */}
                {/* {error && <p className="text-center text-red-600">{error}</p>} */}
                {/* {book && ( */}
                <article className="space-y-6">
                    {/* Cover */}
                    <div className="flex justify-center">
                        <div className="w-44 sm:w-52 aspect-[3/4] rounded-xl overflow-hidden shadow-md border border-gray-100 bg-gradient-to-br from-blue-100 to-purple-100">
                            {/* If book.cover: <img src={book.cover} alt="" className="w-full h-full object-cover" /> */}
                            {/* Else placeholder like BookCard: */}
                            {bookDetail?.cover && <img src={bookDetail.cover} alt={bookDetail.title} className="w-full h-full object-cover" />}
                            {!bookDetail?.cover && <div className="w-full h-full flex items-center justify-center">
                                <BookOpen className="text-blue-500" size={48} />
                            </div>}
                        </div>
                    </div>
                    {/* Title block */}
                    <header className="text-center space-y-1">
                        <h1 className="text-2xl font-bold text-gray-800 leading-tight">
                            {/* {book.title} */}
                            {bookDetail?.title}
                        </h1>
                        <p className="text-base text-gray-600">
                            by {/* {book.author} */}{bookDetail?.author}
                        </p>
                    </header>
                    {/* Metadata row — equal thirds */}
                    <div
                        className="grid grid-cols-3 gap-3"
                    >
                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm py-3 px-2 text-center">
                            <div className="flex items-center justify-center gap-1 text-amber-500 mb-0.5">
                                <Star size={16} fill="currentColor" />
                                <span className="font-semibold text-gray-800">
                                    {/* {book.rating} */}{bookDetail?.rating}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500">Rating</p>
                        </div>
                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm py-3 px-2 text-center">
                            <p className="font-semibold text-gray-800">
                                {/* {book.pages} */}{bookDetail?.pages}
                            </p>
                            <p className="text-xs text-gray-500">Pages</p>
                        </div>
                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm py-3 px-2 text-center">
                            <p className="font-semibold text-gray-800 text-sm line-clamp-2">
                                {/* {book.genre} */}{bookDetail?.genre}
                            </p>
                            <p className="text-xs text-gray-500">Genre</p>
                        </div>
                    </div>
                    {bookDetail?.status === 'reading' && (
                        <div className="space-y-3">
                            <p className="text-center text-sm text-gray-500 capitalize">Status: Reading</p>
                        </div>
                    )}
                    {bookDetail?.status === 'want-to-read' && (
                        <div className="space-y-3">
                            <p className="text-center text-sm text-gray-500 capitalize">Status: Want to read</p>
                        </div>
                    )}
                    {bookDetail?.status === 'read' && (
                        <div className="space-y-3">
                            <p className="text-center text-sm text-gray-500 capitalize">Status: Read</p>
                        </div>
                    )}
                    {/* Primary action */}
                    <div className="space-y-3">
                        <button
                            type="button"
                            onClick={handleReadBook}
                            className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-xl shadow-sm transition-colors"
                        >
                            <BookOpen size={20} />
                            Read the book
                        </button>
                        <button
                            type="button"
                            onClick={handleAddToLibrary}
                            className="w-full flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-blue-600 font-medium py-3 px-4 rounded-xl border border-blue-200 shadow-sm transition-colors"
                        >
                            <Plus size={20} />
                            Add to library
                        </button>
                    </div>
                    {/* Optional: reading status */}
                    {/* <p className="text-center text-sm text-gray-500 capitalize">Status: {book.status}</p> */}
                </article>
                {/* )} */}
            </main>
            <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
        </div>
    );
}

export default BookDetail;