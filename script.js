// ДЕТАЛЬНАЯ БАЗА ДАННЫХ ЖИВОТНЫХ с признаками для точной классификации
const animalDatabase = [
    // ПТИЦЫ
    {
        emoji: '🐤',
        type: 'bird',
        category: 'animal',
        size: 'small',
        shape: 'round',
        texture: 'fluffy',
        colors: ['yellow', 'orange'],
        features: ['beak', 'fluffy', 'small'],
        keywords: ['chick', 'baby', 'bird'],
        sizeRatio: {min: 0.1, max: 0.3}, // Относительно кадра
        aspectRatio: {min: 0.8, max: 1.2} // Круглая форма
    },
    {
        emoji: '🐦',
        type: 'bird',
        category: 'animal',
        size: 'small',
        shape: 'oval',
        texture: 'smooth',
        colors: ['any'],
        features: ['beak', 'wings'],
        keywords: ['bird'],
        sizeRatio: {min: 0.1, max: 0.3},
        aspectRatio: {min: 1.2, max: 2.0}
    },
    
    // ГРЫЗУНЫ
    {
        emoji: '🐭',
        type: 'rodent',
        category: 'animal',
        size: 'tiny',
        shape: 'small_round',
        texture: 'smooth',
        colors: ['gray', 'white', 'brown'],
        features: ['small_ears', 'long_tail', 'tiny'],
        keywords: ['mouse', 'rat'],
        sizeRatio: {min: 0.05, max: 0.2},
        aspectRatio: {min: 0.7, max: 1.3}
    },
    {
        emoji: '🐹',
        type: 'rodent',
        category: 'animal',
        size: 'small',
        shape: 'chubby',
        texture: 'fluffy',
        colors: ['brown', 'white', 'gold', 'orange'],
        features: ['chubby', 'cheeks', 'round'],
        keywords: ['hamster'],
        sizeRatio: {min: 0.1, max: 0.25},
        aspectRatio: {min: 0.8, max: 1.2}
    },
    {
        emoji: '🐰',
        type: 'rodent',
        category: 'animal',
        size: 'small',
        shape: 'oval',
        texture: 'fluffy',
        colors: ['white', 'gray', 'brown'],
        features: ['long_ears', 'fluffy'],
        keywords: ['rabbit', 'bunny'],
        sizeRatio: {min: 0.1, max: 0.3},
        aspectRatio: {min: 0.9, max: 1.5}
    },
    
    // КОШКИ
    {
        emoji: '🐱',
        type: 'cat',
        category: 'animal',
        size: 'medium',
        shape: 'graceful',
        texture: 'fluffy',
        colors: ['orange', 'gray', 'black', 'white', 'brown'],
        features: ['pointy_ears', 'whiskers', 'graceful'],
        keywords: ['cat', 'kitten'],
        sizeRatio: {min: 0.2, max: 0.5},
        aspectRatio: {min: 0.8, max: 1.5}
    },
    {
        emoji: '🐯',
        type: 'cat',
        category: 'animal',
        size: 'large',
        shape: 'powerful',
        texture: 'striped',
        colors: ['orange', 'black', 'yellow'],
        features: ['stripes', 'strong', 'powerful'],
        keywords: ['tiger'],
        sizeRatio: {min: 0.3, max: 0.7},
        aspectRatio: {min: 1.0, max: 2.0}
    },
    {
        emoji: '🦁',
        type: 'cat',
        category: 'animal',
        size: 'large',
        shape: 'powerful',
        texture: 'fluffy',
        colors: ['yellow', 'orange', 'brown'],
        features: ['mane', 'strong'],
        keywords: ['lion'],
        sizeRatio: {min: 0.3, max: 0.7},
        aspectRatio: {min: 0.9, max: 1.8}
    },
    
    // СОБАКИ
    {
        emoji: '🐶',
        type: 'dog',
        category: 'animal',
        size: 'medium',
        shape: 'friendly',
        texture: 'fluffy',
        colors: ['brown', 'black', 'white', 'gold', 'gray', 'orange'],
        features: ['floppy_ears', 'snout', 'friendly'],
        keywords: ['dog', 'puppy'],
        sizeRatio: {min: 0.2, max: 0.6},
        aspectRatio: {min: 0.9, max: 1.8}
    },
    
    // ЛИСЫ
    {
        emoji: '🦊',
        type: 'fox',
        category: 'animal',
        size: 'medium',
        shape: 'sleek',
        texture: 'fluffy',
        colors: ['orange', 'red', 'brown', 'white'],
        features: ['pointy_ears', 'bushy_tail', 'sleek'],
        keywords: ['fox'],
        sizeRatio: {min: 0.2, max: 0.5},
        aspectRatio: {min: 1.0, max: 2.0}
    },
    
    // КРУПНЫЕ ЖИВОТНЫЕ
    {
        emoji: '🐮',
        type: 'cow',
        category: 'animal',
        size: 'large', // ОБЯЗАТЕЛЬНО крупное!
        shape: 'stocky',
        texture: 'smooth',
        colors: ['black', 'white', 'brown'],
        features: ['spots', 'horns', 'large', 'stocky'], // ОБЯЗАТЕЛЬНО должны быть пятна или рога!
        keywords: ['cow', 'bull'],
        sizeRatio: {min: 0.5, max: 0.9}, // УЖЕСТОЧЕНО: только ОЧЕНЬ крупное животное
        aspectRatio: {min: 0.8, max: 1.5},
        requiresSpots: true // ТРЕБУЕТСЯ наличие пятен
    },
    {
        emoji: '🐷',
        type: 'pig',
        category: 'animal',
        size: 'medium',
        shape: 'round',
        texture: 'smooth',
        colors: ['pink', 'white'],
        features: ['snout', 'round', 'pink'],
        keywords: ['pig'],
        sizeRatio: {min: 0.2, max: 0.5},
        aspectRatio: {min: 0.8, max: 1.2}
    },
    {
        emoji: '🐻',
        type: 'bear',
        category: 'animal',
        size: 'large',
        shape: 'round',
        texture: 'fluffy',
        colors: ['brown', 'black', 'white'],
        features: ['round', 'large', 'fluffy'],
        keywords: ['bear'],
        sizeRatio: {min: 0.3, max: 0.8},
        aspectRatio: {min: 0.8, max: 1.3}
    },
    {
        emoji: '🐼',
        type: 'panda',
        category: 'animal',
        size: 'large',
        shape: 'round',
        texture: 'fluffy',
        colors: ['black', 'white'],
        features: ['round', 'black_white', 'large'],
        keywords: ['panda'],
        sizeRatio: {min: 0.3, max: 0.8},
        aspectRatio: {min: 0.8, max: 1.3}
    },
    
    // ДРУГИЕ
    {
        emoji: '🐸',
        type: 'frog',
        category: 'animal',
        size: 'small',
        shape: 'round',
        texture: 'smooth',
        colors: ['green'],
        features: ['round', 'green'],
        keywords: ['frog'],
        sizeRatio: {min: 0.1, max: 0.3},
        aspectRatio: {min: 0.8, max: 1.2}
    },
    {
        emoji: '🐵',
        type: 'monkey',
        category: 'animal',
        size: 'medium',
        shape: 'organic',
        texture: 'furry',
        colors: ['brown', 'gray'],
        features: ['organic', 'furry'],
        keywords: ['monkey'],
        sizeRatio: {min: 0.2, max: 0.5},
        aspectRatio: {min: 0.8, max: 1.5}
    }
];

// Умная база эмодзи с признаками формы, текстуры и цвета (для не-животных)
const emojiDatabase = {
    
    // ТРАНСПОРТ
    '🚗': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['gray', 'black', 'white', 'red', 'blue', 'yellow'], context: 'geometric'},
    '🚕': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['yellow', 'black'], context: 'geometric'},
    '🚙': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['gray', 'black', 'white', 'blue', 'red'], context: 'geometric'},
    '🚌': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['blue', 'red', 'yellow', 'white'], context: 'geometric'},
    '🚎': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['blue', 'white'], context: 'geometric'},
    '🏎️': {type: 'vehicle', shape: 'oval', texture: 'metallic', colors: ['red', 'black', 'yellow'], context: 'geometric'},
    '🚓': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['blue', 'white', 'black'], context: 'geometric'},
    '🚑': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['white', 'red'], context: 'geometric'},
    '🚒': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['red'], context: 'geometric'},
    '🚐': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['white', 'gray', 'blue'], context: 'geometric'},
    '🚚': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['gray', 'blue', 'red', 'white'], context: 'geometric'},
    '🚛': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['gray', 'blue', 'red'], context: 'geometric'},
    '🚜': {type: 'vehicle', shape: 'rectangle', texture: 'metallic', colors: ['green', 'yellow', 'red'], context: 'geometric'},
    
    // ЕДА
    '🍋': {type: 'food', shape: 'oval', texture: 'smooth', colors: ['yellow'], context: 'organic'},
    '🍌': {type: 'food', shape: 'curved', texture: 'smooth', colors: ['yellow'], context: 'organic'},
    '🍎': {type: 'food', shape: 'round', texture: 'smooth', colors: ['red', 'green'], context: 'organic'},
    '🍊': {type: 'food', shape: 'round', texture: 'smooth', colors: ['orange'], context: 'organic'},
    '🍐': {type: 'food', shape: 'oval', texture: 'smooth', colors: ['green', 'yellow'], context: 'organic'},
    '🍓': {type: 'food', shape: 'round', texture: 'bumpy', colors: ['red'], context: 'organic'},
    '🍉': {type: 'food', shape: 'round', texture: 'striped', colors: ['green', 'red'], context: 'organic'},
    '🍇': {type: 'food', shape: 'round', texture: 'smooth', colors: ['purple', 'green'], context: 'organic'},
    '🍒': {type: 'food', shape: 'round', texture: 'smooth', colors: ['red'], context: 'organic'},
    '🍑': {type: 'food', shape: 'round', texture: 'smooth', colors: ['orange', 'pink'], context: 'organic'},
    '🥭': {type: 'food', shape: 'oval', texture: 'smooth', colors: ['orange', 'yellow', 'green'], context: 'organic'},
    '🍍': {type: 'food', shape: 'oval', texture: 'bumpy', colors: ['yellow', 'green'], context: 'organic'},
    '🥥': {type: 'food', shape: 'round', texture: 'rough', colors: ['brown', 'white'], context: 'organic'},
    '🥝': {type: 'food', shape: 'oval', texture: 'rough', colors: ['brown', 'green'], context: 'organic'},
    
    // ПРИРОДА
    '🌊': {type: 'nature', shape: 'horizontal', texture: 'liquid', colors: ['blue'], context: 'bottom'},
    '🌞': {type: 'nature', shape: 'round', texture: 'smooth', colors: ['yellow', 'orange'], context: 'top'},
    '🌝': {type: 'nature', shape: 'round', texture: 'smooth', colors: ['yellow', 'white'], context: 'top'},
    '🌚': {type: 'nature', shape: 'round', texture: 'smooth', colors: ['gray', 'black'], context: 'top'},
    '☁️': {type: 'nature', shape: 'round', texture: 'soft', colors: ['white', 'gray'], context: 'top'},
    '🌈': {type: 'nature', shape: 'curved', texture: 'smooth', colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple'], context: 'top'},
    '🌳': {type: 'nature', shape: 'vertical', texture: 'rough', colors: ['green', 'brown'], context: 'organic'},
    '🌲': {type: 'nature', shape: 'vertical', texture: 'rough', colors: ['green', 'brown'], context: 'organic'},
    '🌵': {type: 'nature', shape: 'vertical', texture: 'rough', colors: ['green'], context: 'organic'},
    '🏔️': {type: 'nature', shape: 'triangle', texture: 'rough', colors: ['gray', 'white', 'brown'], context: 'top'},
    
    // ЛИЦА
    '😀': {type: 'face', shape: 'round', texture: 'smooth', colors: ['yellow', 'orange'], context: 'organic'},
    '😃': {type: 'face', shape: 'round', texture: 'smooth', colors: ['yellow', 'orange'], context: 'organic'},
    '😄': {type: 'face', shape: 'round', texture: 'smooth', colors: ['yellow', 'orange'], context: 'organic'},
    '😁': {type: 'face', shape: 'round', texture: 'smooth', colors: ['yellow', 'orange'], context: 'organic'},
    '😊': {type: 'face', shape: 'round', texture: 'smooth', colors: ['yellow', 'orange'], context: 'organic'},
    '🙂': {type: 'face', shape: 'round', texture: 'smooth', colors: ['yellow', 'orange'], context: 'organic'},
    
    // ЗДАНИЯ
    '🏠': {type: 'building', shape: 'rectangle', texture: 'solid', colors: ['brown', 'red', 'blue', 'gray'], context: 'geometric'},
    '🏡': {type: 'building', shape: 'rectangle', texture: 'solid', colors: ['brown', 'green', 'gray'], context: 'geometric'},
    '🏢': {type: 'building', shape: 'rectangle', texture: 'solid', colors: ['gray', 'blue', 'white'], context: 'geometric'},
    
    // ОБЪЕКТЫ
    '⭐': {type: 'object', shape: 'star', texture: 'sharp', colors: ['yellow', 'white'], context: 'geometric'},
    '🌟': {type: 'object', shape: 'star', texture: 'sharp', colors: ['yellow', 'white'], context: 'geometric'},
    '❤️': {type: 'object', shape: 'heart', texture: 'smooth', colors: ['red'], context: 'organic'},
    
    // ДОПОЛНИТЕЛЬНЫЕ для лучшего покрытия
    '🍫': {type: 'food', shape: 'rectangle', texture: 'smooth', colors: ['brown'], context: 'organic'},
    '🌤️': {type: 'nature', shape: 'round', texture: 'soft', colors: ['blue', 'white'], context: 'top'}
};

// Все эмодзи для fallback (включая животных)
const allEmojis = [
    ...animalDatabase.map(a => a.emoji),
    ...Object.keys(emojiDatabase)
];

// Элементы DOM
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const selectBtn = document.getElementById('selectBtn');
const previewSection = document.getElementById('previewSection');
const originalImage = document.getElementById('originalImage');
const emojiResult = document.getElementById('emojiResult');
const generateBtn = document.getElementById('generateBtn');
const loadingIndicator = document.getElementById('loadingIndicator');

// Обработчик клика на кнопку выбора фото
selectBtn.addEventListener('click', () => {
    fileInput.click();
});

// Обработчик клика на область загрузки
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

// Обработчик выбора файла
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
});

// Обработчики drag and drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleFile(file);
    }
});

// Функция обработки загруженного файла
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Пожалуйста, выберите изображение!');
        return;
    }

    const reader = new FileReader();
    
    reader.onload = (e) => {
        originalImage.src = e.target.result;
        previewSection.style.display = 'block';
        
        // Ждем загрузки изображения, затем анализируем и генерируем эмодзи
        originalImage.onload = () => {
            analyzeAndGenerateEmoji();
        };
        
        // Плавная прокрутка к результату
        previewSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    
    reader.readAsDataURL(file);
}

// Функция анализа изображения с приоритетом ФОРМЫ над цветом
function analyzeImage(image) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    const maxSize = 400; // Увеличиваем для лучшего анализа форм
    const scale = Math.min(maxSize / image.width, maxSize / image.height, 1);
    
    canvas.width = image.width * scale;
    canvas.height = image.height * scale;
    
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    const width = canvas.width;
    const height = canvas.height;
    
    // АНАЛИЗ ФОРМЫ (приоритет #1)
    const shapeAnalysis = analyzeShape(imageData, width, height);
    
    // АНАЛИЗ ТЕКСТУРЫ (приоритет #2)
    const textureAnalysis = analyzeTexture(imageData, width, height);
    
    // АНАЛИЗ КОНТЕКСТА - расположение цветов (приоритет #3)
    const contextAnalysis = analyzeContext(imageData, width, height);
    
    // АНАЛИЗ ЦВЕТОВ (приоритет #4)
    const colorAnalysis = analyzeColors(imageData, width, height);
    
    return {
        shape: shapeAnalysis,
        texture: textureAnalysis,
        context: contextAnalysis,
        colors: colorAnalysis,
        width: width,
        height: height
    };
}

// Анализ формы изображения
function analyzeShape(imageData, width, height) {
    const pixels = imageData.data;
    
    // Анализ соотношения сторон
    const aspectRatio = width / height;
    const isHorizontal = aspectRatio > 1.3;
    const isVertical = aspectRatio < 0.7;
    const isSquare = aspectRatio > 0.9 && aspectRatio < 1.1;
    
    // Анализ границ и контуров
    let edgeCount = 0;
    let sharpEdges = 0;
    let smoothEdges = 0;
    
    // Анализ распределения объектов
    let centerMassX = 0;
    let centerMassY = 0;
    let totalMass = 0;
    
    // Анализ геометрических форм
    let rectangularRegions = 0;
    let roundRegions = 0;
    let organicRegions = 0;
    
    const step = 4; // Шаг анализа
    for (let y = step; y < height - step; y += step) {
        for (let x = step; x < width - step; x += step) {
            const idx = (y * width + x) * 4;
            const r = pixels[idx];
            const g = pixels[idx + 1];
            const b = pixels[idx + 2];
            const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
            
            // Вычисляем центр масс
            if (brightness < 0.9) { // Игнорируем очень светлые области
                centerMassX += x * (1 - brightness);
                centerMassY += y * (1 - brightness);
                totalMass += (1 - brightness);
            }
            
            // Анализ границ
            const neighbors = [
                pixels[((y - step) * width + x) * 4],
                pixels[((y + step) * width + x) * 4],
                pixels[(y * width + (x - step)) * 4],
                pixels[(y * width + (x + step)) * 4]
            ];
            
            const currentBrightness = brightness;
            let maxDiff = 0;
            for (const neighbor of neighbors) {
                const nBrightness = (neighbor * 0.299 + pixels[((y - step) * width + x) * 4 + 1] * 0.587 + pixels[((y - step) * width + x) * 4 + 2] * 0.114) / 255;
                maxDiff = Math.max(maxDiff, Math.abs(currentBrightness - nBrightness));
            }
            
            if (maxDiff > 0.2) {
                edgeCount++;
                if (maxDiff > 0.4) sharpEdges++;
                else smoothEdges++;
            }
        }
    }
    
    // Нормализуем центр масс
    if (totalMass > 0) {
        centerMassX /= totalMass;
        centerMassY /= totalMass;
    }
    
    // Определяем тип формы
    const edgeRatio = edgeCount / ((width / step) * (height / step));
    const sharpEdgeRatio = sharpEdges / (edgeCount || 1);
    
    let shapeType = 'organic';
    if (sharpEdgeRatio > 0.6 && edgeRatio > 0.15) {
        shapeType = 'rectangle'; // Много резких границ = прямоугольник
    } else if (sharpEdgeRatio < 0.3 && edgeRatio < 0.1) {
        shapeType = 'round'; // Мало границ, плавные = круг
    } else if (aspectRatio > 1.5 || aspectRatio < 0.6) {
        shapeType = isHorizontal ? 'horizontal' : 'vertical';
    } else if (sharpEdgeRatio < 0.4) {
        shapeType = 'oval';
    }
    
    return {
        type: shapeType,
        aspectRatio: aspectRatio,
        isHorizontal: isHorizontal,
        isVertical: isVertical,
        isSquare: isSquare,
        edgeRatio: edgeRatio,
        sharpEdgeRatio: sharpEdgeRatio,
        centerMass: { x: centerMassX / width, y: centerMassY / height }
    };
}

// Анализ текстуры
function analyzeTexture(imageData, width, height) {
    const pixels = imageData.data;
    let smoothTransitions = 0;
    let sharpTransitions = 0;
    let gradientCount = 0;
    
    const step = 4;
    for (let y = step; y < height - step; y += step) {
        for (let x = step; x < width - step; x += step) {
            const idx = (y * width + x) * 4;
            const r1 = pixels[idx];
            const g1 = pixels[idx + 1];
            const b1 = pixels[idx + 2];
            
            // Сравниваем с соседями
            const rightIdx = (y * width + (x + step)) * 4;
            const r2 = pixels[rightIdx];
            const g2 = pixels[rightIdx + 1];
            const b2 = pixels[rightIdx + 2];
            
            const diff = Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
            
            if (diff < 30) {
                smoothTransitions++;
            } else if (diff > 100) {
                sharpTransitions++;
            }
            
            // Проверка градиентов
            const downIdx = ((y + step) * width + x) * 4;
            const r3 = pixels[downIdx];
            const g3 = pixels[downIdx + 1];
            const b3 = pixels[downIdx + 2];
            
            const verticalDiff = Math.abs(r1 - r3) + Math.abs(g1 - g3) + Math.abs(b1 - b3);
            if (verticalDiff > 20 && verticalDiff < 80) {
                gradientCount++;
            }
        }
    }
    
    const total = smoothTransitions + sharpTransitions;
    const smoothRatio = smoothTransitions / (total || 1);
    const gradientRatio = gradientCount / (total || 1);
    
    let textureType = 'smooth';
    if (smoothRatio < 0.3) {
        textureType = 'metallic'; // Много резких переходов
    } else if (smoothRatio > 0.7 && gradientRatio > 0.3) {
        textureType = 'fluffy'; // Плавные переходы с градиентами
    } else if (smoothRatio > 0.8) {
        textureType = 'smooth';
    } else if (gradientRatio > 0.4) {
        textureType = 'liquid';
    } else {
        textureType = 'rough';
    }
    
    return {
        type: textureType,
        smoothRatio: smoothRatio,
        sharpRatio: sharpTransitions / (total || 1),
        gradientRatio: gradientRatio
    };
}

// Анализ контекста - расположение цветов
function analyzeContext(imageData, width, height) {
    const pixels = imageData.data;
    
    // Разделяем изображение на зоны: верх, центр, низ
    const topZone = { blue: 0, yellow: 0, gray: 0, count: 0 };
    const centerZone = { blue: 0, yellow: 0, gray: 0, count: 0 };
    const bottomZone = { blue: 0, yellow: 0, gray: 0, count: 0 };
    
    const topHeight = Math.floor(height * 0.3);
    const bottomStart = Math.floor(height * 0.7);
    
    for (let y = 0; y < height; y += 4) {
        for (let x = 0; x < width; x += 4) {
            const idx = (y * width + x) * 4;
            const r = pixels[idx];
            const g = pixels[idx + 1];
            const b = pixels[idx + 2];
            
            const color = getColorCategory(r, g, b);
            let zone;
            
            if (y < topHeight) {
                zone = topZone;
            } else if (y > bottomStart) {
                zone = bottomZone;
            } else {
                zone = centerZone;
            }
            
            zone.count++;
            if (color === 'blue') zone.blue++;
            if (color === 'yellow') zone.yellow++;
            if (color === 'gray') zone.gray++;
        }
    }
    
    // Нормализуем
    const normalize = (zone) => ({
        blue: zone.blue / (zone.count || 1),
        yellow: zone.yellow / (zone.count || 1),
        gray: zone.gray / (zone.count || 1)
    });
    
    return {
        top: normalize(topZone),
        center: normalize(centerZone),
        bottom: normalize(bottomZone)
    };
}

// Анализ цветов
function analyzeColors(imageData, width, height) {
    const pixels = imageData.data;
    const colorStats = {
        skinTone: 0,
        green: 0,
        blue: 0,
        brown: 0,
        red: 0,
        orange: 0,
        yellow: 0,
        gray: 0,
        white: 0,
        black: 0
    };
    
    let totalR = 0, totalG = 0, totalB = 0;
    let totalBrightness = 0;
    let pixelCount = 0;
    
    for (let i = 0; i < pixels.length; i += 16) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        
        totalR += r;
        totalG += g;
        totalB += b;
        
        const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        totalBrightness += brightness;
        
        const color = getColorCategory(r, g, b);
        if (colorStats.hasOwnProperty(color)) {
            colorStats[color]++;
        }
        
        if (isSkinTone(r, g, b)) {
            colorStats.skinTone++;
        }
        
        pixelCount++;
    }
    
    const normalizedColorStats = {};
    for (const color in colorStats) {
        normalizedColorStats[color] = colorStats[color] / pixelCount;
    }
    
    const avgR = totalR / pixelCount;
    const avgG = totalG / pixelCount;
    const avgB = totalB / pixelCount;
    const avgBrightness = totalBrightness / pixelCount;
    const dominantColor = getDominantColor(avgR, avgG, avgB);
    
    return {
        dominant: dominantColor,
        stats: normalizedColorStats,
        brightness: avgBrightness,
        rgb: { r: avgR, g: avgG, b: avgB }
    };
}

// Функция определения телесных оттенков
function isSkinTone(r, g, b) {
    // Телесные оттенки обычно имеют:
    // - R > G > B (или близко к этому)
    // - R в диапазоне 100-255
    // - G в диапазоне 80-240
    // - B в диапазоне 50-200
    const sum = r + g + b;
    if (sum === 0) return false;
    
    const rRatio = r / sum;
    const gRatio = g / sum;
    const bRatio = b / sum;
    
    // Более гибкие условия для различных оттенков кожи
    const isWarmTone = r > 100 && r > g && g > b;
    const hasSkinRatios = rRatio > 0.32 && rRatio < 0.58 &&
                          gRatio > 0.22 && gRatio < 0.48 &&
                          bRatio > 0.12 && bRatio < 0.38;
    
    // Дополнительная проверка: не слишком яркий и не слишком темный
    const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
    const validBrightness = brightness > 0.3 && brightness < 0.9;
    
    return isWarmTone && hasSkinRatios && validBrightness;
}

// Функция определения категории цвета
function getColorCategory(r, g, b) {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    const brightness = max / 255;
    const saturation = max === 0 ? 0 : delta / max;
    
    // Серый/белый/черный
    if (saturation < 0.15) {
        if (brightness > 0.85) return 'white';
        if (brightness < 0.2) return 'black';
        return 'gray';
    }
    
    // Определяем цветовой тон
    let hue = 0;
    if (delta !== 0) {
        if (max === r) {
            hue = ((g - b) / delta) % 6;
        } else if (max === g) {
            hue = (b - r) / delta + 2;
        } else {
            hue = (r - g) / delta + 4;
        }
    }
    hue = Math.round(hue * 60);
    if (hue < 0) hue += 360;
    
    // Категоризируем
    if (hue >= 0 && hue < 30) return 'red';
    if (hue >= 30 && hue < 60) return 'orange';
    if (hue >= 60 && hue < 90) return 'yellow';
    if (hue >= 90 && hue < 150) return 'green';
    if (hue >= 150 && hue < 240) return 'blue';
    if (hue >= 240 && hue < 300) return 'purple';
    return 'red';
}

// Функция расчета контрастности
function calculateContrast(imageData) {
    const pixels = imageData.data;
    let minBrightness = 1;
    let maxBrightness = 0;
    
    for (let i = 0; i < pixels.length; i += 16) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        
        minBrightness = Math.min(minBrightness, brightness);
        maxBrightness = Math.max(maxBrightness, brightness);
    }
    
    return maxBrightness - minBrightness;
}

// Функция определения доминирующего цвета
function getDominantColor(r, g, b) {
    // Нормализуем значения
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    
    // Определяем насыщенность
    const saturation = max === 0 ? 0 : delta / max;
    
    // Определяем яркость
    const brightness = max / 255;
    
    // Если низкая насыщенность - серый/белый/черный
    if (saturation < 0.2) {
        if (brightness > 0.8) return 'white';
        if (brightness < 0.3) return 'black';
        return 'gray';
    }
    
    // Определяем цветовой тон
    let hue = 0;
    if (delta !== 0) {
        if (max === r) {
            hue = ((g - b) / delta) % 6;
        } else if (max === g) {
            hue = (b - r) / delta + 2;
        } else {
            hue = (r - g) / delta + 4;
        }
    }
    hue = Math.round(hue * 60);
    if (hue < 0) hue += 360;
    
    // Категоризируем цвет
    if (hue >= 0 && hue < 30) return 'red';
    if (hue >= 30 && hue < 60) return 'orange';
    if (hue >= 60 && hue < 90) return 'yellow';
    if (hue >= 90 && hue < 150) return 'green';
    if (hue >= 150 && hue < 240) return 'blue';
    if (hue >= 240 && hue < 300) return 'purple';
    return 'pink';
}

// Функция определения, является ли объект животным
function isAnimal(analysis) {
    const { shape, texture, colors } = analysis;
    
    // Признаки животного:
    // 1. Органическая форма (не прямоугольник)
    // 2. Пушистая или гладкая текстура (не металлическая)
    // 3. Естественные цвета (не яркие синтетические)
    // 4. Нет геометрических признаков транспорта/зданий
    
    const isOrganic = shape.type !== 'rectangle' && shape.sharpEdgeRatio < 0.6;
    const isNaturalTexture = texture.type === 'fluffy' || texture.type === 'smooth' || texture.type === 'rough';
    const isNaturalColor = colors.dominant !== 'gray' || colors.stats.gray < 0.4; // Серый может быть, но не доминирующий
    
    // Если это органическая форма с естественной текстурой - вероятно животное
    return isOrganic && isNaturalTexture && (isNaturalColor || texture.type === 'fluffy');
}

// Функция анализа размера и пропорций объекта
function analyzeAnimalSize(analysis) {
    const { shape, width, height } = analysis;
    
    // Вычисляем относительный размер объекта в кадре
    // Используем анализ границ и распределение объектов
    const totalArea = width * height;
    
    // Оцениваем размер на основе:
    // 1. Плотности границ (больше границ = больше объект)
    // 2. Распределения центра масс (если объект в центре и занимает много места)
    const edgeDensity = shape.edgeRatio; // Плотность границ
    const centerMassDistance = shape.centerMass ? 
        Math.sqrt(Math.pow(shape.centerMass.x - 0.5, 2) + Math.pow(shape.centerMass.y - 0.5, 2)) :
        0.5;
    
    // Если объект в центре и много границ - вероятно крупный объект
    // Если мало границ и объект маленький - вероятно маленький объект
    const sizeRatio = Math.min(
        edgeDensity * 2 + (1 - centerMassDistance) * 0.3,
        0.9
    );
    
    // Определяем размер на основе соотношения
    let size = 'medium';
    if (sizeRatio < 0.1) size = 'tiny';      // Очень маленький
    else if (sizeRatio < 0.2) size = 'small'; // Маленький
    else if (sizeRatio < 0.4) size = 'medium'; // Средний
    else if (sizeRatio < 0.7) size = 'large';  // Крупный
    else size = 'large'; // Очень крупный
    
    return {
        size,
        sizeRatio,
        aspectRatio: shape.aspectRatio
    };
}

// Функция детальной классификации животных
function classifyAnimal(analysis) {
    const { shape, texture, colors } = analysis;
    const sizeInfo = analyzeAnimalSize(analysis);
    
    console.log('Детальный анализ животного:', {
        размер: sizeInfo.size,
        размер_ratio: sizeInfo.sizeRatio.toFixed(2),
        соотношение_сторон: sizeInfo.aspectRatio.toFixed(2),
        форма: shape.type,
        текстура: texture.type,
        цвет: colors.dominant,
        цвета: {
            желтый: (colors.stats.yellow * 100).toFixed(1) + '%',
            серый: (colors.stats.gray * 100).toFixed(1) + '%',
            оранжевый: (colors.stats.orange * 100).toFixed(1) + '%',
            коричневый: (colors.stats.brown * 100).toFixed(1) + '%'
        }
    });
    
    // ПРИОРИТЕТНАЯ ЛОГИКА: быстрая проверка для очевидных случаев
    // Желтое маленькое животное = цыпленок
    if (colors.dominant === 'yellow' && colors.stats.yellow > 0.3 && 
        (sizeInfo.size === 'small' || sizeInfo.size === 'tiny') &&
        shape.type === 'round') {
        console.log('🚀 ПРИОРИТЕТ: Желтое маленькое круглое = 🐤');
        return [{emoji: '🐤', score: 0.95, animal: animalDatabase.find(a => a.emoji === '🐤')}];
    }
    
    // Серая маленькая = мышь
    if (colors.dominant === 'gray' && colors.stats.gray > 0.3 && 
        (sizeInfo.size === 'tiny' || sizeInfo.size === 'small')) {
        console.log('🚀 ПРИОРИТЕТ: Серая маленькая = 🐭');
        return [{emoji: '🐭', score: 0.95, animal: animalDatabase.find(a => a.emoji === '🐭')}];
    }
    
    // Оранжевое среднее = кошка/лиса
    if (colors.dominant === 'orange' && colors.stats.orange > 0.3 && 
        sizeInfo.size === 'medium') {
        console.log('🚀 ПРИОРИТЕТ: Оранжевое среднее = 🐱/🦊');
        // Будет оценено дальше
    }
    
    // Коричневое среднее = собака
    if (colors.dominant === 'brown' && colors.stats.brown > 0.3 && 
        sizeInfo.size === 'medium') {
        console.log('🚀 ПРИОРИТЕТ: Коричневое среднее = 🐶');
        // Будет оценено дальше
    }
    
    const candidates = [];
    
    // Проходим по базе животных и оцениваем каждое
    for (const animal of animalDatabase) {
        let score = 0;
        
        // ОСОБАЯ ПРОВЕРКА ДЛЯ КОРОВЫ - должна быть ТОЛЬКО крупной!
        if (animal.emoji === '🐮') {
            // КОРОВА: проверяем строгие условия
            if (sizeInfo.size !== 'large' || sizeInfo.sizeRatio < 0.5) {
                console.log('🐮 ПРОПУЩЕНА: размер не подходит', sizeInfo.size, sizeInfo.sizeRatio);
                continue; // Пропускаем корову, если она не крупная!
            }
            // Проверяем цвет - корова должна быть черно-белой или коричневой
            const hasBlackWhite = (colors.stats.black > 0.1 && colors.stats.white > 0.1);
            const hasBrown = colors.dominant === 'brown' || colors.stats.brown > 0.2;
            if (!hasBlackWhite && !hasBrown) {
                // Если нет черно-белого или коричневого - НЕ корова!
                if (colors.dominant === 'yellow' || colors.dominant === 'gray' || colors.dominant === 'orange') {
                    console.log('🐮 ПРОПУЩЕНА: неподходящий цвет', colors.dominant);
                    continue; // Пропускаем корову!
                }
            }
        }
        
        // 1. РАЗМЕР (вес 30%) - ВАЖНО для различения!
        const sizeMatch = matchAnimalSize(sizeInfo.size, animal.size, sizeInfo.sizeRatio, animal.sizeRatio);
        if (sizeMatch === 0 && animal.emoji !== '🐮') {
            // Если размер не подходит (кроме коровы, которую мы уже проверили)
            continue;
        }
        score += sizeMatch * 0.3;
        
        // 2. ФОРМА (вес 25%)
        const shapeMatch = matchAnimalShape(shape, animal.shape, sizeInfo.aspectRatio, animal.aspectRatio);
        score += shapeMatch * 0.25;
        
        // 3. ТЕКСТУРА (вес 20%)
        const textureMatch = matchAnimalTexture(texture, animal.texture);
        score += textureMatch * 0.2;
        
        // 4. ЦВЕТ (вес 15%) - ВАЖНО внутри категории животных!
        const colorMatch = matchAnimalColor(colors, animal.colors);
        if (colorMatch === 0) {
            // Если цвет не подходит - пропускаем
            continue;
        }
        score += colorMatch * 0.15;
        
        // 5. ОСОБЕННОСТИ (вес 10%) - дополнительные признаки (передаем sizeInfo)
        const featuresMatch = matchAnimalFeatures(sizeInfo, animal.features, texture);
        score += featuresMatch * 0.1;
        
        // ДЕБАГ-ВЫВОД для каждого животного
        console.log(`  ${animal.emoji} ${animal.type}: размер=${(sizeMatch*100).toFixed(0)}%, форма=${(shapeMatch*100).toFixed(0)}%, текстура=${(textureMatch*100).toFixed(0)}%, цвет=${(colorMatch*100).toFixed(0)}%, итого=${(score*100).toFixed(1)}%`);
        
        if (score > 0.25) { // Более низкий порог для животных
            candidates.push({ 
                emoji: animal.emoji, 
                score, 
                animal,
                details: {
                    размер: sizeMatch,
                    форма: shapeMatch,
                    текстура: textureMatch,
                    цвет: colorMatch
                }
            });
        }
    }
    
    // Сортируем по оценке
    candidates.sort((a, b) => b.score - a.score);
    
    console.log('Топ-5 животных:', candidates.slice(0, 5).map(c => 
        `${c.emoji} ${c.animal.type} (${(c.score * 100).toFixed(1)}%)`
    ));
    
    return candidates;
}

// Функция сопоставления размера животного
function matchAnimalSize(actualSize, animalSize, sizeRatio, animalSizeRange) {
    // ОСОБАЯ ПРОВЕРКА ДЛЯ КОРОВЫ - должна быть ТОЛЬКО крупной!
    if (animalSize === 'large' && actualSize !== 'large') {
        return 0.0; // КОРОВА НЕ МОЖЕТ БЫТЬ маленькой или средней!
    }
    
    // Точное совпадение
    if (actualSize === animalSize) {
        // Проверяем диапазон размера
        if (sizeRatio >= animalSizeRange.min && sizeRatio <= animalSizeRange.max) {
            return 1.0;
        }
        return 0.8; // Размер совпал, но не в диапазоне
    }
    
    // Проверяем диапазон размера
    if (sizeRatio >= animalSizeRange.min && sizeRatio <= animalSizeRange.max) {
        // Частичные совпадения
        const sizeOrder = ['tiny', 'small', 'medium', 'large'];
        const actualIdx = sizeOrder.indexOf(actualSize);
        const animalIdx = sizeOrder.indexOf(animalSize);
        const diff = Math.abs(actualIdx - animalIdx);
        
        if (diff === 1) return 0.6; // Соседний размер
        if (diff === 2) return 0.3; // Через один
        return 0.1;
    }
    
    // Частичные совпадения
    const sizeOrder = ['tiny', 'small', 'medium', 'large'];
    const actualIdx = sizeOrder.indexOf(actualSize);
    const animalIdx = sizeOrder.indexOf(animalSize);
    const diff = Math.abs(actualIdx - animalIdx);
    
    if (diff === 1) return 0.4; // Соседний размер (снижено)
    if (diff === 2) return 0.2; // Через один (снижено)
    return 0.05; // Очень низкая оценка
}

// Функция сопоставления формы животного
function matchAnimalShape(shapeAnalysis, animalShape, aspectRatio, animalAspectRange) {
    const shapeType = shapeAnalysis.type;
    
    // Проверяем соотношение сторон
    const aspectMatch = aspectRatio >= animalAspectRange.min && aspectRatio <= animalAspectRange.max;
    
    // Точное совпадение формы
    if (shapeType === animalShape && aspectMatch) return 1.0;
    if (shapeType === animalShape) return 0.8;
    
    // Частичные совпадения
    if (animalShape === 'round' && (shapeType === 'round' || shapeType === 'oval')) {
        return aspectMatch ? 0.9 : 0.7;
    }
    if (animalShape === 'oval' && (shapeType === 'oval' || shapeType === 'round')) {
        return aspectMatch ? 0.9 : 0.7;
    }
    if (animalShape === 'small_round' && shapeType === 'round' && aspectRatio < 1.3) {
        return 0.8;
    }
    if (animalShape === 'chubby' && shapeType === 'round') {
        return 0.8;
    }
    if (animalShape === 'organic' && shapeType !== 'rectangle') {
        return aspectMatch ? 0.7 : 0.5;
    }
    
    return 0.3;
}

// Функция сопоставления текстуры животного
function matchAnimalTexture(textureAnalysis, animalTexture) {
    const textureType = textureAnalysis.type;
    
    if (textureType === animalTexture) return 1.0;
    
    // Пушистые животные
    if (animalTexture === 'fluffy') {
        if (textureType === 'fluffy') return 1.0;
        if (textureType === 'smooth' && textureAnalysis.gradientRatio > 0.2) return 0.7;
        return 0.4;
    }
    
    // Гладкие животные
    if (animalTexture === 'smooth') {
        if (textureType === 'smooth') return 1.0;
        if (textureType === 'fluffy' && textureAnalysis.smoothRatio > 0.7) return 0.6;
        return 0.4;
    }
    
    // Полосатые (тигры)
    if (animalTexture === 'striped') {
        if (textureAnalysis.sharpRatio > 0.3 && textureAnalysis.edgeRatio > 0.1) return 0.8;
        return 0.3;
    }
    
    return 0.3;
}

// Функция сопоставления цвета животного (ВАЖНО!)
function matchAnimalColor(colorAnalysis, animalColors) {
    const dominant = colorAnalysis.dominant;
    const stats = colorAnalysis.stats;
    
    // Если 'any' - принимаем любой цвет
    if (animalColors.includes('any')) return 0.8;
    
    // ОСОБАЯ ЛОГИКА ДЛЯ КОРОВЫ - должна быть черно-белой или коричневой
    // НЕ должна быть желтой, серой, оранжевой!
    if (animalColors.includes('black') && animalColors.includes('white')) {
        // Корова - должна иметь черный И белый цвета одновременно
        const hasBlackWhite = (stats.black > 0.1 && stats.white > 0.1) || 
                             (dominant === 'black' && stats.white > 0.15) ||
                             (dominant === 'white' && stats.black > 0.15);
        if (!hasBlackWhite) {
            // Если нет черно-белого сочетания, но есть другие цвета - НЕ корова!
            if (dominant === 'yellow' || dominant === 'orange' || dominant === 'gray') {
                return 0.0; // Желтый/оранжевый/серый НЕ корова!
            }
        }
    }
    
    // Точное совпадение доминирующего цвета
    if (animalColors.includes(dominant)) {
        const colorPercentage = stats[dominant] || 0;
        return 0.8 + (colorPercentage * 0.2); // 0.8-1.0
    }
    
    // Проверяем статистику цветов
    let maxMatch = 0;
    let totalMatch = 0;
    for (const color of animalColors) {
        if (stats[color]) {
            totalMatch += stats[color];
            if (stats[color] > maxMatch) {
                maxMatch = stats[color];
            }
        }
    }
    
    // Желтый цвет - важный признак для цыпленка! ПРИОРИТЕТ!
    if (animalColors.includes('yellow') && (dominant === 'yellow' || stats.yellow > 0.3)) {
        return 1.0; // Максимальная оценка для желтого
    }
    
    // Серый цвет - важный для мыши! ПРИОРИТЕТ!
    if (animalColors.includes('gray') && (dominant === 'gray' || stats.gray > 0.3)) {
        return 0.95; // Очень высокая оценка для серого
    }
    
    // Оранжевый цвет - для лисы/тигра
    if (animalColors.includes('orange') && (dominant === 'orange' || stats.orange > 0.3)) {
        return 0.9;
    }
    
    if (totalMatch > 0.3) return 0.6 + (totalMatch * 0.2);
    if (maxMatch > 0.2) return 0.4 + (maxMatch * 0.2);
    if (maxMatch > 0.1) return 0.3;
    
    return 0.2;
}

// Функция сопоставления особенностей животного
function matchAnimalFeatures(sizeInfo, animalFeatures, textureAnalysis) {
    // Упрощенная версия - можно улучшить с помощью ML
    // Пока используем косвенные признаки
    
    let score = 0.5; // Базовая оценка
    
    // Маленькое животное
    if (animalFeatures.includes('tiny') || animalFeatures.includes('small')) {
        if (sizeInfo.size === 'tiny' || sizeInfo.size === 'small') {
            score += 0.2;
        }
    }
    
    // Крупное животное
    if (animalFeatures.includes('large')) {
        if (sizeInfo.size === 'large') {
            score += 0.2;
        }
    }
    
    // Пушистое
    if (animalFeatures.includes('fluffy') && textureAnalysis.type === 'fluffy') {
        score += 0.1;
    }
    
    // Круглое
    if (animalFeatures.includes('round')) {
        score += 0.1; // Уже учтено в форме
    }
    
    return Math.min(score, 1.0);
}

// Функция подбора эмодзи с ПРИОРИТЕТОМ ФОРМЫ над цветом
function selectEmojiByAnalysis(analysis) {
    const { shape, texture, context, colors } = analysis;
    
    console.log('Анализ:', {
        форма: shape.type,
        текстура: texture.type,
        доминирующий_цвет: colors.dominant,
        контекст: {
            синий_вверху: context.top.blue,
            синий_внизу: context.bottom.blue
        }
    });
    
    // ШАГ 1: Проверяем, является ли объект животным
    if (isAnimal(analysis)) {
        console.log('Обнаружено животное! Запускаем детальную классификацию...');
        const animalCandidates = classifyAnimal(analysis);
        
        if (animalCandidates.length > 0) {
            const bestAnimal = animalCandidates[0];
            console.log(`✅ ВЫБРАНО: ${bestAnimal.emoji} ${bestAnimal.animal.type} (${(bestAnimal.score * 100).toFixed(1)}%)`);
            console.log('Детали:', bestAnimal.details);
            
            // ФИНАЛЬНАЯ ПРОВЕРКА: корова не должна выбираться для маленьких животных!
            if (bestAnimal.emoji === '🐮') {
                const sizeInfo = analyzeAnimalSize(analysis);
                if (sizeInfo.size !== 'large' || sizeInfo.sizeRatio < 0.5) {
                    console.warn('⚠️ КОРОВА ОТКЛОНЕНА: размер не подходит! Выбираем следующий вариант...');
                    if (animalCandidates.length > 1) {
                        return animalCandidates[1].emoji;
                    }
                }
                // Проверяем цвет
                if (colors.dominant === 'yellow' || colors.dominant === 'gray' || colors.dominant === 'orange') {
                    console.warn('⚠️ КОРОВА ОТКЛОНЕНА: неподходящий цвет! Выбираем следующий вариант...');
                    if (animalCandidates.length > 1) {
                        return animalCandidates[1].emoji;
                    }
                }
            }
            
            return bestAnimal.emoji;
        }
    }
    
    // ШАГ 2: Если не животное - используем общую классификацию
    console.log('Не животное, используем общую классификацию...');
    const candidates = [];
    
    // Проходим по всем эмодзи (кроме животных) и оцениваем соответствие
    for (const [emoji, features] of Object.entries(emojiDatabase)) {
        let score = 0;
        
        // 1. ПРИОРИТЕТ: Соответствие ФОРМЫ (вес 40%)
        const shapeMatch = matchShape(shape, features.shape);
        score += shapeMatch * 0.4;
        
        // 2. ПРИОРИТЕТ: Соответствие ТЕКСТУРЫ (вес 30%)
        const textureMatch = matchTexture(texture, features.texture);
        score += textureMatch * 0.3;
        
        // 3. ПРИОРИТЕТ: Соответствие КОНТЕКСТА (вес 20%)
        const contextMatch = matchContext(context, features.context, colors);
        score += contextMatch * 0.2;
        
        // 4. Соответствие ЦВЕТА (вес 10% - самый низкий приоритет!)
        const colorMatch = matchColor(colors, features.colors);
        score += colorMatch * 0.1;
        
        if (score > 0.3) { // Минимальный порог
            candidates.push({ emoji, score, features });
        }
    }
    
    // Сортируем по оценке
    candidates.sort((a, b) => b.score - a.score);
    
    console.log('Топ-3 кандидата:', candidates.slice(0, 3).map(c => `${c.emoji} (${(c.score * 100).toFixed(1)}%)`));
    
    // Возвращаем лучший вариант
    if (candidates.length > 0) {
        return candidates[0].emoji;
    }
    
    // Fallback: случайный выбор
    console.warn('Не найдено подходящих эмодзи, используем случайный выбор');
    return allEmojis[Math.floor(Math.random() * allEmojis.length)];
}

// Функция сопоставления формы
function matchShape(shapeAnalysis, emojiShape) {
    const shapeType = shapeAnalysis.type;
    const sharpEdgeRatio = shapeAnalysis.sharpEdgeRatio;
    
    // Точное совпадение
    if (shapeType === emojiShape) return 1.0;
    
    // Прямоугольные формы (машины, здания) - много резких границ
    if (emojiShape === 'rectangle') {
        if (shapeType === 'rectangle') return 1.0;
        if (sharpEdgeRatio > 0.5 && shapeAnalysis.edgeRatio > 0.1) return 0.9; // Много резких границ = прямоугольник
        if (shapeType === 'horizontal' && sharpEdgeRatio > 0.4) return 0.8;
        return 0.3;
    }
    
    // Круглые формы (цыплята, фрукты)
    if (emojiShape === 'round') {
        if (shapeType === 'round') return 1.0;
        if (shapeType === 'oval' && sharpEdgeRatio < 0.3) return 0.8; // Плавные границы
        if (shapeType === 'organic' && sharpEdgeRatio < 0.4) return 0.7;
        return 0.3;
    }
    
    // Овальные формы (лимоны, бананы)
    if (emojiShape === 'oval') {
        if (shapeType === 'oval') return 1.0;
        if (shapeType === 'round' && sharpEdgeRatio < 0.3) return 0.7;
        if (shapeType === 'organic' && sharpEdgeRatio < 0.4) return 0.6;
        return 0.3;
    }
    
    // Органические формы (животные, лица)
    if (emojiShape === 'organic') {
        if (shapeType === 'organic') return 1.0;
        if (shapeType === 'round' || shapeType === 'oval') return 0.8;
        if (shapeType !== 'rectangle' && sharpEdgeRatio < 0.5) return 0.6;
        return 0.3;
    }
    
    // Горизонтальные формы (вода)
    if (emojiShape === 'horizontal') {
        if (shapeType === 'horizontal' || shapeAnalysis.isHorizontal) return 1.0;
        if (shapeType === 'rectangle' && shapeAnalysis.aspectRatio > 1.2) return 0.8;
        return 0.3;
    }
    
    // Вертикальные формы (деревья, горы)
    if (emojiShape === 'vertical') {
        if (shapeType === 'vertical' || shapeAnalysis.isVertical) return 1.0;
        if (shapeType === 'rectangle' && shapeAnalysis.aspectRatio < 0.8) return 0.8;
        return 0.3;
    }
    
    return 0.2;
}

// Функция сопоставления текстуры
function matchTexture(textureAnalysis, emojiTexture) {
    const textureType = textureAnalysis.type;
    const smoothRatio = textureAnalysis.smoothRatio;
    const gradientRatio = textureAnalysis.gradientRatio;
    const sharpRatio = textureAnalysis.sharpRatio;
    
    // Точное совпадение
    if (textureType === emojiTexture) return 1.0;
    
    // Пушистые текстуры (цыплята, животные) - плавные переходы с градиентами
    if (emojiTexture === 'fluffy') {
        if (textureType === 'fluffy') return 1.0;
        // Плавные переходы + градиенты = пушистое
        if (smoothRatio > 0.6 && gradientRatio > 0.25) return 0.9;
        if (smoothRatio > 0.5 && gradientRatio > 0.15) return 0.7;
        if (textureType === 'smooth' && gradientRatio > 0.2) return 0.6;
        return 0.3;
    }
    
    // Гладкие текстуры (лимоны, фрукты) - очень плавные, мало градиентов
    if (emojiTexture === 'smooth') {
        if (textureType === 'smooth') return 1.0;
        // Очень плавные, мало резких переходов
        if (smoothRatio > 0.7 && sharpRatio < 0.2) return 0.9;
        if (smoothRatio > 0.6 && sharpRatio < 0.3) return 0.7;
        if (textureType === 'fluffy' && gradientRatio < 0.15) return 0.6;
        return 0.3;
    }
    
    // Металлические текстуры (машины) - много резких переходов
    if (emojiTexture === 'metallic') {
        if (textureType === 'metallic') return 1.0;
        if (sharpRatio > 0.5) return 0.9;
        if (sharpRatio > 0.4 && smoothRatio < 0.4) return 0.7;
        return 0.3;
    }
    
    // Жидкие текстуры (вода) - плавные с градиентами
    if (emojiTexture === 'liquid') {
        if (textureType === 'liquid') return 1.0;
        if (textureType === 'smooth' && gradientRatio > 0.25) return 0.8;
        if (smoothRatio > 0.6 && gradientRatio > 0.2) return 0.7;
        return 0.3;
    }
    
    // Шероховатые текстуры
    if (emojiTexture === 'rough') {
        if (textureType === 'rough') return 1.0;
        if (textureType !== 'smooth' && sharpRatio > 0.3) return 0.6;
        return 0.3;
    }
    
    return 0.3;
}

// Функция сопоставления контекста
function matchContext(contextAnalysis, emojiContext, colorAnalysis) {
    if (!emojiContext) return 0.5; // Нет контекста = нейтральная оценка
    
    // Синий вверху = небо 🌤️
    if (emojiContext === 'top') {
        if (contextAnalysis.top.blue > 0.25) return 1.0;
        if (contextAnalysis.top.blue > 0.15) return 0.8;
        if (contextAnalysis.top.yellow > 0.2) return 0.7; // Солнце
        return 0.4;
    }
    
    // Синий внизу = вода 🌊
    if (emojiContext === 'bottom') {
        if (contextAnalysis.bottom.blue > 0.25) return 1.0;
        if (contextAnalysis.bottom.blue > 0.15) return 0.8;
        return 0.3;
    }
    
    // Геометрические формы (машины, здания) - обычно в центре, серые
    if (emojiContext === 'geometric') {
        const grayInCenter = contextAnalysis.center.gray;
        if (grayInCenter > 0.3) return 0.9; // Много серого в центре = машина/здание
        if (grayInCenter > 0.2) return 0.7;
        return 0.5;
    }
    
    // Органические формы (животные, лица, еда) - обычно в центре
    if (emojiContext === 'organic') {
        // Органические формы могут быть везде, но чаще в центре
        return 0.6;
    }
    
    return 0.4;
}

// Функция сопоставления цвета (низкий приоритет)
function matchColor(colorAnalysis, emojiColors) {
    if (!emojiColors || emojiColors.length === 0) return 0.5;
    
    const dominant = colorAnalysis.dominant;
    const stats = colorAnalysis.stats;
    
    // Проверяем, есть ли доминирующий цвет в списке цветов эмодзи
    if (emojiColors.includes(dominant)) {
        // Если цвет точно совпадает, даем высокую оценку
        const colorPercentage = stats[dominant] || 0;
        return 0.7 + (colorPercentage * 0.3); // 0.7-1.0 в зависимости от процента
    }
    
    // Проверяем статистику цветов
    let maxMatch = 0;
    let totalMatch = 0;
    for (const color of emojiColors) {
        if (stats[color]) {
            totalMatch += stats[color];
            if (stats[color] > maxMatch) {
                maxMatch = stats[color];
            }
        }
    }
    
    // Если несколько цветов совпадают, это хорошо
    if (totalMatch > 0.3) return 0.6 + (totalMatch * 0.3);
    if (maxMatch > 0.2) return 0.4 + (maxMatch * 0.3);
    if (maxMatch > 0.1) return 0.3;
    
    return 0.2;
}

// Функция анализа и генерации эмодзи
function analyzeAndGenerateEmoji() {
    if (!originalImage.complete || !originalImage.naturalWidth) {
        // Если изображение еще не загружено, используем случайный выбор
        generateEmoji();
        return;
    }
    
    // Показываем индикатор загрузки
    showLoading();
    
    // Используем setTimeout для асинхронной обработки и плавного UX
    setTimeout(() => {
        try {
            const analysis = analyzeImage(originalImage);
            const selectedEmoji = selectEmojiByAnalysis(analysis);
            displayEmoji(selectedEmoji);
        } catch (error) {
            console.error('Ошибка анализа изображения:', error);
            // Fallback на случайный выбор
            generateEmoji();
        }
    }, 100);
}

// Функция генерации случайного эмодзи (fallback)
function generateEmoji() {
    const randomEmoji = allEmojis[Math.floor(Math.random() * allEmojis.length)];
    displayEmoji(randomEmoji);
}

// Функция показа индикатора загрузки
function showLoading() {
    emojiResult.style.display = 'none';
    loadingIndicator.style.display = 'flex';
}

// Функция отображения эмодзи с анимацией
function displayEmoji(emoji) {
    loadingIndicator.style.display = 'none';
    emojiResult.style.display = 'block';
    emojiResult.style.transform = 'scale(0)';
    emojiResult.style.opacity = '0';
    
    setTimeout(() => {
        emojiResult.textContent = emoji;
        emojiResult.style.transform = 'scale(1)';
        emojiResult.style.opacity = '1';
    }, 100);
}

// Обработчик кнопки генерации
generateBtn.addEventListener('click', () => {
    if (originalImage.src) {
        analyzeAndGenerateEmoji();
    }
});

// Инициализация: скрываем секцию предпросмотра при загрузке
previewSection.style.display = 'none';
