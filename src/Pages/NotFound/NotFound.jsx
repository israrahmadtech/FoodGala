import { Link } from 'react-router-dom'

function NotFound() {
    return <div className='min-h-screen flex items-center justify-center flex-col bg-white/10 backdrop-blur-lg border border-white/20'>
        <div className='text-brown w-full max-w-md text-center bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl shadow-xl p-8 mx-4'>
            <h3 className='text-2xl font-bold mb-3'>Page Not Found: 404</h3>
            <p className='text-xl font'>Go to <Link to='/' className='text-green'>Home</Link></p>
        </div>
    </div>
}

export default NotFound