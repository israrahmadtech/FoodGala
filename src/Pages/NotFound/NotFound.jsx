import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white/10 backdrop-blur-xl px-4">
            <div className="bg-white/40 border border-white/30 backdrop-blur-md shadow-2xl rounded-3xl p-10 max-w-md w-full text-center animate-fadeIn">

                {/* Decorative 404 Circle */}
                <div className="mx-auto mb-6 w-24 h-24 rounded-full bg-brown/10 border border-brown/20 flex items-center justify-center text-brown text-3xl font-bold shadow-md">
                    404
                </div>

                <h1 className="text-2xl font-bold text-brown mb-2">
                    Page Not Found
                </h1>

                <p className="text-brown mb-6">
                    Oops! The page you’re looking for doesn’t exist or was moved.
                </p>

                <Link
                    to="/"
                    className="inline-block bg-green text-white px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all shadow-md"
                >
                    Go to Home
                </Link>
            </div>
        </div>
    );
}

export default NotFound;
