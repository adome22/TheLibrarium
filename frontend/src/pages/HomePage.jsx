import Header from "../components/Header.jsx";
import SearchBar from "../components/SearchBar.jsx";
import BookCard from "../components/BookCard.jsx";

const HomePage = () => {
    const books = [];

    for (let i = 0; i < 10; i++) {
        books.push(<BookCard />);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const textElement = document.getElementById('thankYouText');
        const originalText = "The Librarium";

        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_-+=[]{}|;:,.<>?';

        originalText.split('').forEach(char => {
            const span = document.createElement('span');
            span.innerHTML = char === ' ' ? '&nbsp;' : char;
            textElement.appendChild(span);
        });

        const letters = Array.from(textElement.children);

        function createDecoderAnimation() {
            const tl = gsap.timeline({
                onComplete: () => {
                    gsap.delayedCall(1, () => tl.restart());
                }
            });

            letters.forEach((letter, i) => {
                const originalChar = letter.innerHTML;
                if (originalChar === '&nbsp;') return;

                let proxy = {
                    charIndex: 0
                }

                    ;

                tl.to(proxy, {

                    charIndex: chars.length - 1,
                    duration: 1.5,
                    ease: "power2.inOut",
                    onUpdate: () => {
                        const randomIndex = Math.floor(Math.random() * chars.length);
                        letter.textContent = chars[randomIndex];
                    }

                    ,
                    onComplete: () => {
                        letter.textContent = originalChar;
                    }
                }

                    , i * 0.1);
            });

            tl.to({}

                , {
                    duration: 1,

                });
        }

        createDecoderAnimation();
    });


    return (

        
        <div className="min-h-screen min-w-screen bg-slate-900">
            
            <Header />
            <div class="text-container">
                <h1 class="thank-you-text" id="thankYouText">
                </h1>
            </div>
            <div className="flex-col items-center justify-center">
                
                <SearchBar />

            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5">
                {books};

            </div>

        </div>
    )
}

export default HomePage;
