

const BookCard = () => {

    return (
    <div class="max-w-100 bg-white border border-gray-200 rounded-lg shadow-lg shadow-blue-900/100 dark:bg-gray-800 dark:border-gray-700 mx-10 my-15 hover:scale-105 duration-300">
        <a href="#">
            <img class="rounded-t-lg object-bottom opacity-80" src="https://www.openculture.com/?attachment_id=56360" alt="book cover" />
        
            <div class="p-5">
                <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Book</h5>
            <p class="font-normal text-gray-700 dark:text-gray-400">Elmeri Savioja</p>
            <p class=" font-normal text-gray-700 dark:text-gray-400">2025</p>
            </div>
        </a>
    </div>
    )
}

export default BookCard;