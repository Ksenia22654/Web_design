 const imageWrapper = document.getElementById('imageWrapper');
        const mainImage = document.getElementById('mainImage');
        const overlayText = document.getElementById('overlayText');
        
        const imagesData = [
            { src: "https://picsum.photos/id/20/300/300", text: " Пейзаж" },
            { src: "https://picsum.photos/id/42/300/300", text: " Музыка" },
            { src: "https://picsum.photos/id/155/300/300", text: " Природа" },
            { src: "https://picsum.photos/id/169/300/300", text: " Закат" },
            { src: "https://picsum.photos/id/96/300/300", text: " Горы" }
        ];
        
        let currentImageIndex = 0;
    
        function changeImageAndOverlay() {
            currentImageIndex = (currentImageIndex + 1) % imagesData.length;
            const newData = imagesData[currentImageIndex];
            
            mainImage.src = newData.src;
            overlayText.textContent = newData.text;
        }
        
        imageWrapper.addEventListener('click', (event) => {
            event.stopPropagation();
            changeImageAndOverlay();
        });
        
        const caption = document.getElementById('caption');
        
        caption.addEventListener('click', (event) => {
            event.stopPropagation();
            caption.style.color = 'blue';
            caption.style.transform = 'scale(1.05)';
            setTimeout(() => {
                caption.style.transform = 'scale(1)';
            }, 200);
        });
        console.log('Страница загружена. Вариант 1:');
        console.log('- При наведении на строку: шрифт 48pt, белый, голубой фон');
        console.log('- При клике на изображение: меняется картинка и надпись');
        console.log('- При клике на подпись: цвет подписи становится синим');