const BRAND_PENGUIN = 'penguin';
const BRAND_OXFORD = 'oxford';
const BRAND_NYRB = 'nyrb';
const BRAND_PRINCETON = 'princeton';
const PENGUIN_STYLE_MODERN = 'modern';

const defaultNYRBColors = {
    background: '#F4ECEB',
    border: '#8A1233',
    title: '#8A1233',
    author: '#1C5D80'
};

const config = {
    canvas: {
        width: 500,
        height: 775
    },
    photoArea: {
        yOffset: 0, // Y position where photo area starts
        height: 533 // approximate height of the photo area
    },
    brands: {
        [BRAND_PENGUIN]: {
            authorFont: {
                small: "20px 'FuturaPTW01-Book', sans-serif",
                medium: "26px 'FuturaPTW01-Book', sans-serif",
                large: "32px 'FuturaPTW01-Book', sans-serif"
            },
            titleFont: "24px 'MrsEavesItalic', serif",
            subtitleFont: "18px 'MrsEavesItalic', serif",
            authorColor: '#D28928',
            titleColor: '#FFFFFF',
            subtitleColor: '#FFFFFF',
            authorPosition: { align: 'center', x: 250, y: 651 },
            titlePosition: { align: 'center', x: 250, y: 685 },
            subtitlePosition: { align: 'center', x: 250, y: 710 }
        },
        [BRAND_OXFORD]: {
            authorFont: {
                small: "20px 'Capitolium', serif",
                medium: "26px 'Capitolium', serif",
                large: "29px 'Capitolium', serif"
            },
            titleFont: "29px 'Capitolium', serif",
            subtitleFont: "22px 'Capitolium', serif",
            authorColor: '#cc2233',
            titleColor: '#42393E',
            subtitleColor: '#42393E',
            authorPosition: { align: 'left', x: Math.round(500 / 12.25), y: 568 },
            titlePosition: { align: 'left', x: Math.round(500 / 12.25), y: 602 },
            subtitlePosition: { align: 'left', x: Math.round(500 / 12.25), y: 630 }
        },
        [BRAND_NYRB]: {
            authorFont: {
                small: "16px 'Title', sans-serif",
                medium: "18px 'Title', sans-serif",
                large: "20px 'Title', sans-serif"
            },
            titleFont: "22px 'Banner', sans-serif",
            subtitleFont: "13px 'Title', sans-serif",
            authorColor: '#1C5D80',
            titleColor: '#8A1233',
            subtitleColor: '#8A1233',
            authorPosition: { align: 'center', x: 250, y: 650 },
            titlePosition: { align: 'center', x: 250, y: 685 },
            subtitlePosition: { align: 'center', x: 250, y: 710 }
        },
        [BRAND_PRINCETON]: {
            authorFont: {
                small: "18px 'Capitolium', serif",
                medium: "20px 'Capitolium', serif",
                large: "22px 'Capitolium', serif"
            },
            titleFont: "36px 'Capitolium', serif",
            subtitleFont: "19px 'MrsEavesItalic', serif",
            authorColor: '#292018',
            titleColor: '#292018',
            subtitleColor: '#292018',
            authorPosition: { align: 'left', x: 22, y: 170 },
            titlePosition: { align: 'left', x: 22, y: 250 },
            subtitlePosition: { align: 'left', x: 22, y: 340 }
        }
    }
};

const state = {
    brand: '',
    penguinStyle: 'classics',
    authorColor: '',
    coverPhoto: new Image(),
    templateImg: new Image(),
    originalFit: { x: 0, y: 0, width: 0, height: 0 },
    transform: { scale: 1.0, panX: 0, panY: 0 },
    nyrbColors: { ...defaultNYRBColors },
    isTemplateLoaded: false,
    isPhotoLoaded: false,
    activePhotoObjectURL: null
};

let elements = {};
let ctx = { main: null, photo: null, bg: null, dl: null };

// shared assets
const penguinLogoImg = new Image();
penguinLogoImg.src = './assets/penguin-logo.svg';
penguinLogoImg.onload = () => {
    if (state.brand === BRAND_PENGUIN) drawTemplate();
};

const oxfordSvgString = `<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 555 24" style="enable-background:new 0 0 555 24;" xml:space="preserve"><style type="text/css">.st0{fill:#AB182F;}</style><g><path class="st0" d="M180.5,0.8c3.2,0,6.1,0,9.2,0c-0.2,0.3-0.3,0.5-0.5,0.5c-1.6,0.4-1.8,0.7-1.4,2.3c1.2,4.3,2.5,8.5,3.7,12.8c0.1,0.5,0.3,1,0.4,1.7c1.3-4.1,2.6-8.1,3.9-12.1c0.5-1.4,1-2.8,1.3-4.2c0.2-0.8,0.6-1.1,1.4-1.2c0.7-0.1,1,0,1.3,0.8c1.7,5.5,3.4,11,5.1,16.5c0-0.1,0.1-0.1,0.1-0.2c1.4-4.7,2.8-9.4,4.2-14.1c0-0.1,0.1-0.2,0.1-0.4c0.3-1.3,0.1-1.6-1.3-1.9c-0.2,0-0.4-0.2-0.5-0.4c0-0.1,0.1-0.1,0.1-0.2c2.1,0,4.2,0,6.5,0c-0.2,0.2-0.3,0.5-0.4,0.5c-0.9,0.2-1.4,0.9-1.7,1.7c-1,2.8-2,5.5-3,8.3c-1.3,3.8-2.7,7.6-4,11.4c-0.2,0.5-0.4,0.8-1,0.9c-1.9,0.3-1.9,0.4-2.5-1.5c-1.5-4.6-2.9-9.3-4.4-14.1c-0.1,0.3-0.2,0.5-0.3,0.7c-1.5,4.7-3,9.3-4.5,14c-0.2,0.5-0.4,0.8-1,0.8c-0.8,0.1-1.5,0.2-2.3,0.4c-0.6-2-1.2-3.9-1.9-5.8c-1.5-4.7-3-9.5-4.5-14.2c-0.1-0.4-0.3-0.9-0.5-1.3c-0.2-0.7-0.7-1.1-1.4-1.3C180.8,1.3,180.7,1.1,180.5,0.8z"/><path class="st0" d="M261.1,12.9c1,1.1,1.9,2.3,2.9,3.4c1.5,1.7,2.9,3.4,4.5,5c0.7,0.7,1.6,1.1,2.4,1.6c0.1,0.1,0.3,0.2,0.3,0.3c0,0.1-0.2,0.3-0.3,0.3c-2.1,0.1-4.3,0.5-6.3-0.4c-0.8-0.3-1.5-1-2.1-1.6c-1.7-2.2-3.4-4.4-5-6.7c-0.5-0.8-1.1-1.1-2-0.8c0,0-0.1,0.1-0.1,0.1c0,2.3,0,4.5,0.1,6.8c0,1.1,0.6,1.8,1.7,2c0.2,0,0.3,0.3,0.5,0.4c0,0.1-0.1,0.1-0.1,0.2c-3,0-6,0-9.2,0c0.3-0.3,0.4-0.5,0.6-0.6c1.1-0.3,1.7-1,1.8-2.1c0-0.5,0.1-1.1,0.1-1.6c0-4.8,0-9.6,0-14.4c0-0.5-0.1-0.9-0.1-1.4c-0.1-1.1-0.6-1.7-1.7-2c-0.2-0.1-0.3-0.3-0.5-0.4c0-0.1,0.1-0.1,0.1-0.2c0.1,0,0.2,0,0.4,0c2.8,0,5.7,0,8.5,0c1.4,0,2.8,0.1,4.1,0.4c2.6,0.6,4.1,2.3,4.4,4.7c0.3,2.6-0.8,5-3.1,6.2C262.4,12.4,261.8,12.6,261.1,12.9z M255.4,2c0,3.6,0,6.9,0,10.5c0.6,0,1.3,0,1.9,0c1.8-0.1,2.9-0.9,3.4-2.6c0.5-1.7,0.5-3.4,0.1-5c-0.3-1.1-0.9-2.1-2.1-2.4C257.7,2.1,256.6,2.1,255.4,2z"/><path class="st0" d="M110.7,0.9c4.2,0,8.1,0,12,0c0.4,0,0.9,0.1,1.3,0.2c2.7,0.7,4.2,2.5,4.4,5.1c0.2,2.6-1.2,4.9-3.6,6.1c-0.4,0.2-0.9,0.4-1.4,0.6c0.6,0.7,1.2,1.3,1.7,2c1.6,1.9,3.3,3.8,4.9,5.6c0.9,1,1.8,2.1,3.3,2.4c0.1,0,0.2,0.2,0.2,0.3c0,0.1-0.2,0.3-0.3,0.3c-2.1,0.1-4.3,0.5-6.3-0.4c-0.8-0.3-1.5-1-2.1-1.6c-1.7-2.2-3.4-4.4-5-6.7c-0.5-0.8-1.1-1.2-2-0.8c0,0-0.1,0.1-0.1,0.1c0,2.2,0,4.5,0.1,6.7c0,1.1,0.6,1.8,1.7,2c0.2,0,0.3,0.3,0.5,0.4c0,0.1-0.1,0.1-0.1,0.2c-3,0-6,0-9.2,0c0.3-0.3,0.4-0.5,0.5-0.6c1.1-0.3,1.7-1,1.8-2.2c0-0.5,0.1-1,0.1-1.5c0-4.8,0-9.6,0-14.4c0-0.5-0.1-0.9-0.1-1.4c-0.1-1.1-0.6-1.7-1.6-2C111.2,1.4,111,1.1,110.7,0.9z M117.7,12.5c0.7,0,1.3,0,1.9,0c1.8-0.1,3-0.8,3.4-2.6c0.3-1.3,0.4-2.7,0.3-4c-0.2-3-2.6-4.5-5.6-3.5C117.7,5.6,117.7,8.9,117.7,12.5z"/><path class="st0" d="M301.2,23.3c0.2-0.1,0.3-0.4,0.5-0.4c1.1-0.3,1.7-1,1.8-2.2c0-0.5,0.1-1,0.1-1.5c0-4.8,0-9.6,0-14.4c0-0.5-0.1-0.9-0.1-1.4c-0.1-1.1-0.6-1.7-1.7-2c-0.2-0.1-0.3-0.3-0.7-0.6c0.4-0.1,0.5-0.1,0.6-0.1c3,0,5.9,0,8.9,0c2.1,0,4.3,0.2,6.3,0.9c3.5,1.2,5.7,3.6,6.3,7.3c0.5,2.6,0.3,5.2-0.6,7.7c-1.5,4.1-4.7,6.1-8.9,6.6c-1.6,0.2-3.1,0.2-4.7,0.2c-2.6,0-5.1,0-7.7,0C301.3,23.4,301.2,23.4,301.2,23.3z M308.3,2.5c0,0.3,0,0.5,0,0.6c0,5.6,0,11.3,0,16.9c0,0.2,0,0.5,0,0.7c0.1,0.8,0.4,1.2,1.3,1.2c0.7,0,1.4,0,2.1,0c3.2-0.2,5.1-1.6,5.9-4.5c0.9-3.4,1-6.9,0-10.4c-0.6-2-1.9-3.5-3.9-4.2C311.9,2.2,310.1,2.4,308.3,2.5z"/><path class="st0" d="M139.6,0.7c4.4,0.1,8.8,0.2,13.1,0.4c1.3,0.1,2.7,0.6,3.9,1.2c2.5,1.2,4,3.3,4.6,6c0.6,2.8,0.5,5.6-0.5,8.3c-1.5,4.1-4.7,6.1-8.9,6.7c-1.9,0.2-3.8,0.2-5.7,0.2c-2.2,0-4.5,0-6.8-0.2c0.1-0.1,0.3-0.4,0.4-0.4c1.2-0.3,1.8-1,1.8-2.2c0-0.8,0.1-1.6,0.1-2.4c0-4.5,0-8.9,0-13.4c0-0.5-0.1-0.9-0.1-1.4c-0.1-1.1-0.6-1.8-1.7-2c-0.2,0-0.3-0.3-0.5-0.4C139.5,0.9,139.5,0.8,139.6,0.7z M146.5,2.5c0,0.2,0,0.4,0,0.6c0,5.6,0,11.3,0,16.9c0,0.3,0,0.5,0,0.8c0.1,0.8,0.5,1.1,1.2,1.2c0.7,0,1.4,0,2.1,0c3.1-0.2,5.2-1.6,6-4.5c1-3.5,1-7,0-10.4c-0.8-2.5-2.4-4.1-5.1-4.5C149.3,2.3,148,2.5,146.5,2.5z"/><path class="st0" d="M103,11.9c0,3.5-0.9,6.6-3.6,9.1c-2.8,2.6-6.2,3.1-9.9,2.8c-2.8-0.3-5.2-1.3-7.1-3.4c-1.5-1.7-2.2-3.8-2.4-6c-0.3-2.7,0-5.3,1.3-7.8c1.9-3.8,5.2-5.5,9.3-5.8c2.4-0.2,4.8,0.1,7,1.2c3.6,1.8,5.1,4.9,5.4,8.7C103,11,103,11.4,103,11.9z M97.8,12.3c0-2.2-0.2-4.4-1.1-6.4c-0.7-1.6-1.7-2.9-3.3-3.5c-3-1.1-6.1,0.2-7.3,3.5c-1.5,4.2-1.5,8.5,0.1,12.7c0.5,1.3,1.3,2.4,2.6,3.1c3,1.7,6.6,0.3,8-3.1C97.6,16.5,97.8,14.4,97.8,12.3z"/><path class="st0" d="M23,11.9c0,3.4-0.8,6.4-3.3,8.8c-2.8,2.7-6.3,3.3-10.1,3c-2.8-0.3-5.2-1.3-7.1-3.5c-1.5-1.7-2.2-3.8-2.4-6c-0.3-2.7,0-5.4,1.3-7.9c1.9-3.7,5.2-5.5,9.2-5.8c2.4-0.2,4.8,0.1,7,1.2c3.5,1.8,5.1,4.9,5.4,8.7C23.1,11,23,11.4,23,11.9z M17.9,12.3c0-2.2-0.2-4.4-1.1-6.4c-0.7-1.6-1.7-2.9-3.3-3.5c-3-1.1-6.2,0.3-7.3,3.6c-1.5,4.1-1.4,8.3,0.1,12.4c0.5,1.3,1.3,2.4,2.6,3.2c3,1.7,6.6,0.3,8-3.2C17.7,16.5,17.9,14.4,17.9,12.3z"/><path class="st0" d="M241.3,11.9c0,3.5-0.9,6.7-3.6,9.1c-2.8,2.5-6.2,3.1-9.8,2.7c-2.8-0.3-5.2-1.3-7.1-3.4c-1.5-1.7-2.2-3.8-2.4-6c-0.3-2.7,0-5.3,1.3-7.8c1.9-3.8,5.2-5.5,9.3-5.8c2.4-0.2,4.8,0.1,7,1.2c3.6,1.8,5.1,4.9,5.4,8.7C241.3,11,241.3,11.4,241.3,11.9z M236.2,12.3c0-2.2-0.2-4.4-1.1-6.5c-0.7-1.5-1.6-2.8-3.3-3.4c-3-1.2-6.2,0.3-7.3,3.6c-1.5,4.1-1.4,8.3,0.1,12.4c0.5,1.3,1.3,2.5,2.6,3.2c3,1.7,6.6,0.3,8-3.2C236,16.5,236.2,14.4,236.2,12.3z"/><path class="st0" d="M50.6,23.5c-3.1,0-6.2,0-9.2,0c0-0.1-0.1-0.1-0.1-0.2c0.2-0.1,0.4-0.3,0.6-0.4c1.1-0.3,1.5-1,1-2c-1.4-2.4-2.9-4.7-4.5-7.1c-0.7,1.1-1.4,2.2-2,3.2c-0.8,1.2-1.6,2.4-2.3,3.7c-0.7,1.3-0.5,1.8,0.9,2.2c0.2,0.1,0.3,0.3,0.5,0.6c-2.4,0-4.6,0-7,0c0.2-0.3,0.3-0.5,0.5-0.6c0.5-0.4,1.1-0.6,1.4-1.1c2.3-3,4.5-6.1,6.7-9.2c0.1-0.2,0.1-0.5,0-0.7c-1.9-3-3.9-6.1-5.9-9c-0.4-0.6-1.1-1-1.7-1.5c-0.1-0.1-0.2-0.3-0.4-0.6c3.2,0,6.2,0,9.3,0c0.3,0.5-0.2,0.5-0.5,0.6c-1.1,0.3-1.5,1-0.9,2c1.1,1.9,2.3,3.7,3.6,5.7c1.2-2,2.4-3.8,3.5-5.7c0.6-1,0.3-1.9-0.9-2.1c-0.2,0-0.3-0.3-0.6-0.5c2.4,0,4.5,0,6.9,0c-0.2,0.3-0.4,0.5-0.5,0.6c-0.5,0.4-1.1,0.6-1.4,1.1c-2,2.7-4,5.3-5.9,8c0.1,0.2,0.2,0.4,0.3,0.5c2.2,3.3,4.3,6.6,6.5,9.9c0.5,0.8,1,1.7,2,1.9C50.4,22.9,50.5,23.2,50.6,23.5z"/><path class="st0" d="M446.1,23.5c-2.8,0-5.6,0-8.4,0c-0.1,0-0.3-0.2-0.4-0.3c0.1-0.1,0.3-0.3,0.4-0.3c1.5-0.3,1.8-0.7,1.3-2.2c-0.6-1.7-1.2-3.4-1.8-5.2c-0.1-0.4-0.4-0.5-0.8-0.5c-1.8,0-3.5,0-5.3,0c-0.4,0-0.7,0.1-0.8,0.5c-0.6,1.8-1.3,3.6-1.9,5.4c-0.5,1.4-0.2,1.8,1.2,2c0.2,0,0.3,0.2,0.5,0.4c0,0.1-0.1,0.1-0.1,0.2c-2.1,0-4.2,0-6.5,0c0.2-0.2,0.3-0.5,0.4-0.5c1-0.2,1.4-0.9,1.7-1.7c1.1-2.6,2.2-5.2,3.3-7.8c1.7-4,3.3-8,4.9-12c0.2-0.6,0.5-0.9,1.2-0.9c0.5,0,1-0.2,1.7-0.3c0.3,0.9,0.6,1.8,0.9,2.6c2.1,5.8,4.1,11.6,6.2,17.4c0.2,0.5,0.3,1,0.6,1.4c0.3,0.5,0.9,0.8,1.3,1.2c0.2,0.1,0.3,0.3,0.5,0.4C446.3,23.4,446.2,23.4,446.1,23.5z M434,5.9c-1,2.6-1.9,5-2.8,7.5c1.8,0,3.5,0,5.3,0C435.7,10.9,434.9,8.5,434,5.9z"/><path class="st0" d="M73.3,0.8c0,1.5,0,3,0,4.4c-0.4,0.1-0.6,0.1-0.7-0.5c-0.2-1.3-0.9-2.1-2.3-2.2c-1.7-0.1-3.4,0-5.2,0c0,2.7,0,5.5,0,8.4c1.6-0.1,3.2-0.1,4.7-0.3c1.1-0.1,1.6-0.9,1.7-1.9c0.1-0.5,0.3-0.6,0.8-0.5c0,2.2,0,4.4,0,6.7c-0.4,0.1-0.7,0.1-0.7-0.4c-0.2-1.2-0.9-1.9-2.1-2c-1.4-0.1-2.9,0-4.2,0c0,2.9-0.1,5.7,0,8.6c0,1,0.7,1.5,2.2,1.7c0.4,0.1,0.6,0.1,0.5,0.6c-3.3,0-6.5,0-10,0c0.2-0.3,0.3-0.5,0.5-0.5c1.2-0.3,1.8-1.1,1.8-2.3c0-0.5,0.1-1,0.1-1.4c0-4.8,0-9.5,0-14.3c0-0.5-0.1-1-0.1-1.5c-0.1-1,0.6-1.6-1.6-1.9C58.3,1.4,58.2,1.2,58,1c0-0.1,0.1-0.1,0.1-0.2C63.1,0.8,68.1,0.8,73.3,0.8z"/><path class="st0" d="M343.9,18.7c0.3-0.1,0.5-0.1,0.7,0.4c0.4,1.8,1.4,2.7,3.2,2.8c1.1,0.1,2.2,0.1,3.2-0.1c1.3-0.2,2.2-1,2.5-2.4c0.3-1.4,0.1-2.7-1-3.6c-0.8-0.7-1.7-1.2-2.5-1.8c-1.2-0.8-2.4-1.5-3.5-2.4c-2-1.7-2.6-3.9-2-6.4c0.6-2.5,2.4-3.7,4.7-4.3c2.8-0.6,5.5-0.3,8.4,0c0,1.4,0,2.8,0,4.3c-0.4,0.2-0.7,0.1-0.8-0.4c-0.3-1.3-1.2-2.2-2.5-2.4c-1.2-0.2-2.4-0.3-3.5,0c-2.4,0.5-3.2,3.4-1.5,5.2c0.5,0.6,1.2,1,1.9,1.4c1.4,0.9,2.8,1.7,4.1,2.6c2.5,1.7,3.2,4.2,2.6,7.1c-0.6,2.7-2.6,4-5.1,4.6c-2.8,0.6-5.5,0.4-8.3-0.2c-0.2,0-0.5-0.3-0.5-0.5C343.8,21.3,343.9,20,343.9,18.7z"/><path class="st0" d="M452.9,18.6c0.4-0.1,0.6,0,0.7,0.5c0.4,1.7,1.4,2.6,3.2,2.8c1.1,0.1,2.2,0.1,3.2-0.1c1.3-0.2,2.3-1,2.6-2.4c0.3-1.4,0.1-2.7-1-3.7c-0.8-0.7-1.7-1.2-2.6-1.8c-1.2-0.8-2.4-1.5-3.5-2.4c-2-1.7-2.5-3.9-1.9-6.3c0.6-2.4,2.3-3.7,4.6-4.2c2.8-0.7,5.6-0.3,8.4,0c0,1.5,0,2.9,0,4.3c-0.4,0.2-0.7,0.1-0.8-0.4c-0.3-1.5-1.3-2.3-2.7-2.5c-1-0.2-2-0.2-3,0c-1.1,0.1-2.1,0.7-2.4,1.9c-0.4,1.2-0.3,2.4,0.7,3.3c0.5,0.5,1.2,1,1.8,1.4c1.4,0.9,2.8,1.7,4.1,2.6c2.4,1.7,3.3,4.3,2.7,7.2c-0.6,2.7-2.6,4-5.1,4.6c-2.8,0.7-5.6,0.4-8.4-0.2c-0.2,0-0.5-0.3-0.5-0.5C452.9,21.3,452.9,20,452.9,18.6z"/><path class="st0" d="M489.7,0.9c0,1.5,0,2.9,0,4.3c-0.4,0.2-0.7,0.1-0.8-0.4c-0.3-1.4-1.3-2.3-2.7-2.5c-1-0.2-2.1-0.2-3.1-0.1c-1.1,0.1-2,0.7-2.4,1.9c-0.4,1.2-0.3,2.4,0.6,3.4c0.5,0.5,1.1,1,1.7,1.4c1.4,0.9,2.8,1.7,4.1,2.6c2.6,1.7,3.3,4.2,2.8,7.1c-0.5,2.7-2.5,4.1-5,4.7c-2.8,0.7-5.6,0.5-8.4-0.2c-0.2,0-0.5-0.3-0.5-0.5c0-1.3,0-2.6,0-3.9c0.3-0.1,0.6-0.1,0.7,0.5c0.3,1.5,1.2,2.5,2.7,2.7c1.2,0.2,2.5,0.1,3.7,0c1.3-0.2,2.2-1,2.6-2.4c0.3-1.4,0.1-2.7-1-3.7c-0.8-0.7-1.8-1.3-2.7-1.9c-1.1-0.8-2.3-1.5-3.4-2.3c-2-1.7-2.5-3.9-2-6.3c0.6-2.5,2.3-3.7,4.7-4.3c2.8-0.6,5.5-0.5,8.4-0.2c-0.2,0-0.5-0.3-0.5-0.5C548.9,0.3,551.7,0.6,554.5,0.9z"/><path class="st0" d="M554.5,0.9c0,1.5,0,2.9,0,4.3c-0.4,0.2-0.7,0.1-0.8-0.4c-0.3-1.4-1.3-2.3-2.7-2.5c-1-0.2-2.1-0.2-3.1-0.1c-1.1,0.1-2,0.7-2.4,1.9c-0.4,1.2-0.3,2.4,0.6,3.4c0.5,0.5,1.1,1,1.7,1.4c1.4,0.9,2.8,1.7,4.1,2.6c2.6,1.7,3.3,4.2,2.8,7.1c-0.5,2.7-2.5,4.1-5,4.7c-2.8,0.7-5.6,0.5-8.4-0.2c-0.2,0-0.5-0.3-0.5-0.5c0-1.3,0-2.6,0-3.9c0.3-0.1,0.6,0,0.7,0.5c0.3,1.5,1.2,2.5,2.7,2.7c1.2,0.2,2.5,0.1,3.7,0c1.3-0.2,2.2-1,2.6-2.4c0.3-1.4,0.1-2.7-1-3.7c-0.8-0.7-1.8-1.3-2.7-1.9c-1.1-0.8-2.3-1.5-3.4-2.3c-2-1.7-2.5-3.9-2-6.3c0.6-2.5,2.3-3.7,4.7-4.3C548.9,0.3,551.7,0.6,554.5,0.9z"/><path class="st0" d="M396.6,0.8c0,1.6,0,3,0,4.5c-0.4,0.1-0.6,0.1-0.8-0.5c-0.2-0.6-0.6-1.3-1.1-1.6c-2.8-2.1-8.2-0.9-9.9,2.1c-0.9,1.5-1.2,3.1-1.4,4.8c-0.2,2.1-0.2,4.1,0.3,6.1c0.9,4,3.5,6,7.6,5.8c0.6,0,1.2-0.1,1.7-0.2c1.4-0.3,2.4-1.2,2.6-2.7c0-0.2,0.3-0.4,0.4-0.6c0.1,0,0.1,0.1,0.2,0.1c0,1.3,0,2.7,0,4c0,0.2-0.4,0.4-0.7,0.4c-1.8,0.2-3.7,0.4-5.5,0.5c-2,0.1-4-0.3-5.9-1.1c-3.2-1.3-5.1-3.7-5.7-7c-0.7-3.9-0.2-7.5,2.3-10.6c2.3-2.8,5.3-4.1,8.9-4.2C392,0.6,394.3,0.7,396.6,0.8z"/><path class="st0" d="M532.5,18.7c0,1.3,0,2.6,0,3.8c0,0.6-0.5,0.6-0.8,0.7c-2.7,0.6-5.4,0.7-8.1,0.3c-1.8-0.3-3.6-0.8-5.2-1.9c-2.5-1.7-3.6-4.2-4-7.1c-0.4-3.9,0.3-7.4,3.2-10.3c2.2-2.2,4.9-3.3,7.9-3.5c2.4-0.1,4.8,0.1,7.2,0.1c0,1.6,0,3,0,4.5c-0.4,0.1-0.6,0.1-0.8-0.4c-0.2-0.6-0.6-1.3-1.1-1.7c-2.8-2.1-8.2-0.9-9.9,2.1c-0.9,1.5-1.2,3.1-1.3,4.8c-0.2,2.1-0.2,4.1,0.3,6.1c0.9,4,3.5,5.9,7.5,5.8c0.7,0,1.4-0.1,2-0.3c1.3-0.4,2.2-1.2,2.4-2.6C531.9,18.7,532.1,18.5,532.5,18.7z"/><path class="st0" d="M277,23.3c0.2-0.1,0.3-0.3,0.5-0.4c1.1-0.3,1.7-1,1.8-2.1c0-0.5,0.1-1.1,0.1-1.6c0-4.8,0-9.6,0-14.4c0-0.5-0.1-0.9-0.1-1.4c-0.1-1.1-0.6-1.7-1.7-2c-0.2,0-0.3-0.3-0.5-0.5c0,0,0.1-0.1,0.1-0.1c3.3,0,6.6,0,10.2,0c-0.3,0.3-0.4,0.5-0.6,0.6c-0.3,0.1-0.7,0.1-1.1,0.2c-0.9,0.3-1.4,0.9-1.5,1.8c-0.1,0.7-0.1,1.4-0.1,2.1c0,4.7,0,9.4,0,14.2c0,0.3,0,0.6,0,0.8c0.1,0.9,0.3,1.2,1.2,1.2c1.2,0,2.4,0.1,3.6-0.1c1.5-0.1,2.3-1,2.5-2.6c0.1-0.5,0.2-0.6,0.7-0.5c0,1.6,0,3.2,0,4.8c-5.1,0-10.1,0-15.1,0C277.1,23.4,277.1,23.3,277,23.3z"/><path class="st0" d="M419.9,23.4c-5.1,0-10.1,0-15.3,0c0.2-0.3,0.4-0.5,0.5-0.6c1.1-0.3,1.7-1,1.8-2.2c0-0.5,0.1-1,0.1-1.5c0-4.8,0-9.6,0-14.4c0-0.5-0.1-0.9-0.1-1.4c-0.1-1.1-0.6-1.7-1.7-2c-0.2-0.1-0.4-0.3-0.5-0.4c0-0.1,0.1-0.1,0.1-0.2c3.3,0,6.7,0,10.3,0c-0.3,0.3-0.4,0.5-0.6,0.6c-0.4,0.1-0.7,0.1-1.1,0.2c-0.9,0.3-1.4,0.9-1.5,1.8c-0.1,0.7-0.1,1.4-0.1,2.1c0,4.8,0,9.5,0,14.3c0,0.2,0,0.4,0,0.5c0.1,1.2,0.3,1.5,1.5,1.5c1.1,0,2.2,0,3.3-0.1c1.5-0.1,2.4-1,2.6-2.6c0.1-0.5,0.2-0.7,0.7-0.5C419.9,20.2,419.9,21.8,419.9,23.4z"/><path class="st0" d="M497.9,0.8c3,0,6.1,0,9.4,0c-0.3,0.3-0.4,0.5-0.6,0.6c-1.4,0.5-1.8,1-1.8,2.4c0,5.6,0,11.2,0,16.8c0,1.2,0.5,2,1.8,2.3c0.2,0,0.3,0.3,0.6,0.6c-3.3,0-6.4,0-9.7,0c0.3-0.3,0.4-0.5,0.6-0.6c1.2-0.3,1.8-1.1,1.8-2.3c0-0.5,0.1-1,0.1-1.4c0-4.8,0-9.5,0-14.3c0-0.5-0.1-0.9-0.1-1.4c-0.1-1.1-0.6-1.8-1.7-2.1c-0.2,0-0.3-0.3-0.5-0.4C497.8,0.9,497.9,0.9,497.9,0.8z"/><path class="st0" d="M335.9,2.5c0-1.4-1.1-2.5-2.5-2.5S331,1.1,331,2.5c0,0.8,0.4,1.5,0.9,1.9c0,0,0,0,0,0c0.6,0.4,0.9,1.2,0.6,2.7c-0.3,1.4-1.9,2.6-1.4,3.1C331.6,10.8,336.1,7.4,335.9,2.5z"/></g></svg>`;

const oxfordLogoImg = new Image();
const oxfordSvgBlob = new Blob([oxfordSvgString], { type: 'image/svg+xml' });
const oxfordSvgUrl = URL.createObjectURL(oxfordSvgBlob);
oxfordLogoImg.src = oxfordSvgUrl;
oxfordLogoImg.onload = () => {
    URL.revokeObjectURL(oxfordSvgUrl); // imediately clean up blob URL once decoded
    if (state.brand === BRAND_OXFORD) drawTemplate();
};

const getContext = (canvas) => {
    if (!canvas?.getContext) return null;
    const context = canvas.getContext('2d', { willReadFrequently: false });
    if (context) {
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';
    }
    return context;
};

// RAF render queues
let photoRenderFrameId = null;
function queuePhotoRender() {
    if (photoRenderFrameId) return;
    photoRenderFrameId = requestAnimationFrame(() => {
        updateCoverPhoto();
        photoRenderFrameId = null;
    });
}

let textRenderFrameId = null;
function queueTextRender() {
    if (textRenderFrameId) return;
    textRenderFrameId = requestAnimationFrame(() => {
        if (state.brand === BRAND_NYRB) drawTemplate();
        updateText();
        textRenderFrameId = null;
    });
}

// notification handler
let notificationTimer = null;
function showNotification(message, duration = 4000) {
    if (!elements.notification) return;
    elements.notification.textContent = message;
    elements.notification.style.display = 'block';

    if (notificationTimer) clearTimeout(notificationTimer);
    notificationTimer = setTimeout(() => {
        elements.notification.style.display = 'none';
        notificationTimer = null;
    }, duration);
}

function getInputValues() {
    const brandInputs = elements.inputs?.[state.brand];
    if (!brandInputs) return { author: '', title: '', subtitle: '' };
    return {
        author: brandInputs.author?.value || '',
        coauthor: brandInputs.coauthor?.value || '',
        title: brandInputs.title?.value || '',
        subtitle: brandInputs.subtitle?.value || ''
    };
}

function getBrandConfig() {
    return config.brands[state.brand] || config.brands[BRAND_PENGUIN];
}

function getAuthorFontSize(authorLength) {
    const fonts = getBrandConfig().authorFont;
    if (authorLength > 30) return fonts.small;
    if (authorLength > 15) return fonts.medium;
    return fonts.large;
}

function getScaledFont(fontStr, scale) {
    if (scale === 1) return fontStr;
    return fontStr.replace(/(\d+)px/, (_, p1) => `${Math.round(parseInt(p1, 10) * scale)}px`);
}

function updateBrandUI(brandName) {
    elements.brandButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.brand === brandName);
    });

    document.querySelectorAll('.brand-inputs').forEach(div => {
        div.style.display = div.id === `${brandName}-inputs` ? 'block' : 'none';
    });

    updatePenguinStyleUI();
}

function updatePenguinStyleUI() {
    elements.penguinStyleButtons?.forEach(button => {
        const selected = button.dataset.style === state.penguinStyle;
        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', String(selected));
    });

    const classicsControls = document.querySelector('.penguin-classics-controls');
    if (classicsControls) {
        classicsControls.hidden = state.penguinStyle === PENGUIN_STYLE_MODERN;
    }
}

function drawAuthor(author, context = ctx.main, scale = 1) {
    if (!context || !author) return;
    const brandConfig = getBrandConfig();

    context.textBaseline = 'alphabetic';
    context.font = getScaledFont(getAuthorFontSize(author.length), scale);
    context.textAlign = brandConfig.authorPosition.align;
    context.fillStyle = state.authorColor;
    context.fillText(
        author,
        Math.round(brandConfig.authorPosition.x * scale),
        Math.round(brandConfig.authorPosition.y * scale)
    );
}

function drawTitle(title, context = ctx.main, scale = 1) {
    if (!context || !title) return;
    const brandConfig = getBrandConfig();

    context.textBaseline = 'alphabetic';
    context.font = getScaledFont(brandConfig.titleFont, scale);
    context.fillStyle = brandConfig.titleColor;
    context.textAlign = brandConfig.titlePosition.align;
    context.fillText(
        title,
        Math.round(brandConfig.titlePosition.x * scale),
        Math.round(brandConfig.titlePosition.y * scale)
    );
}

function drawSubtitle(subtitle, context = ctx.main, scale = 1) {
    if (!context || !subtitle) return;
    const brandConfig = getBrandConfig();

    context.textBaseline = 'alphabetic';
    context.font = getScaledFont(brandConfig.subtitleFont, scale);
    context.fillStyle = brandConfig.subtitleColor;
    context.textAlign = brandConfig.subtitlePosition.align;
    context.fillText(
        subtitle,
        Math.round(brandConfig.subtitlePosition.x * scale),
        Math.round(brandConfig.subtitlePosition.y * scale)
    );
}

function wrapCanvasText(context, text, maxWidth) {
    if (!text) return [];
    const words = text.trim().split(/\s+/);
    const lines = [];
    let line = '';

    words.forEach(word => {
        const candidate = line ? `${line} ${word}` : word;
        if (context.measureText(candidate).width <= maxWidth) {
            line = candidate;
            return;
        }

        if (line) {
            lines.push(line);
            line = '';
        }

        let fragment = '';
        for (const character of word) {
            if (fragment && context.measureText(fragment + character).width > maxWidth) {
                lines.push(fragment);
                fragment = character;
            } else {
                fragment += character;
            }
        }
        line = fragment;
    });

    if (line) lines.push(line);
    return lines;
}

function splitNYRBCredit(text) {
    const value = text.trim();
    const match = value.match(/^(.*?\bby)\s*(.*)$/i);
    if (!match || !match[1].trim()) {
        return { label: value, name: '' };
    }

    return {
        label: match[1].trim(),
        name: match[2].trim()
    };
}

function getNYRBLayout(context) {
    const { author, title, subtitle } = getInputValues();
    const width = 290;
    const contentWidth = width - 40;
    const titleFont = "700 22px 'Banner', 'FuturaPT-Heavy', sans-serif";
    const creditFont = "600 13px 'Title', sans-serif";
    const creditNameFont = "700 14px 'Title', sans-serif";
    const authorFont = "500 18px 'Title', sans-serif";
    const credit = splitNYRBCredit(subtitle);

    context.save();
    context.font = titleFont;
    const titleLines = wrapCanvasText(context, title.trim().toLocaleUpperCase(), contentWidth);
    context.font = authorFont;
    const authorLines = wrapCanvasText(context, author.trim().toLocaleUpperCase(), contentWidth);
    context.font = creditFont;
    const creditLabelLines = wrapCanvasText(context, credit.label.toLocaleUpperCase(), contentWidth);
    context.font = creditNameFont;
    const creditNameLines = wrapCanvasText(context, credit.name.toLocaleUpperCase(), contentWidth);
    context.restore();

    const titleHeight = titleLines.length * 27;
    const titleAuthorGap = titleLines.length && authorLines.length ? 6 : 0;
    const authorHeight = authorLines.length * 22;
    const creditLabelHeight = creditLabelLines.length * 17;
    const creditNameGap = creditNameLines.length ? 2 : 0;
    const creditNameHeight = creditNameLines.length * 19;
    const contentHeight = titleHeight + titleAuthorGap + authorHeight + 27 +
        creditLabelHeight + creditNameGap + creditNameHeight;
    const naturalHeight = 34 + contentHeight;
    const height = Math.max(134, naturalHeight);
    const contentOffset = (height - naturalHeight) / 2;
    const top = Math.max(30, Math.min(config.canvas.height - height - 30, 285 - height / 2));
    let cursor = top + 17 + contentOffset;
    const titleBaselines = titleLines.map(() => {
        cursor += 22;
        const baseline = cursor;
        cursor += 5;
        return baseline;
    });

    if (titleAuthorGap) cursor += titleAuthorGap;
    const authorBaselines = authorLines.map(() => {
        cursor += 17;
        const baseline = cursor;
        cursor += 5;
        return baseline;
    });

    cursor += 13;
    const dividerY = cursor;
    cursor += 14;
    const creditLabelBaselines = creditLabelLines.map(() => {
        cursor += 13;
        const baseline = cursor;
        cursor += 4;
        return baseline;
    });

    if (creditNameGap) cursor += creditNameGap;
    const creditNameBaselines = creditNameLines.map(() => {
        cursor += 14;
        const baseline = cursor;
        cursor += 5;
        return baseline;
    });

    return {
        width,
        height,
        x: (config.canvas.width - width) / 2,
        top,
        titleLines,
        titleBaselines,
        authorLines,
        authorBaselines,
        creditLabelLines,
        creditLabelBaselines,
        creditNameLines,
        creditNameBaselines,
        dividerY,
        titleFont,
        creditFont,
        creditNameFont,
        authorFont
    };
}

function drawNYRBFrame(context, scale) {
    if (!context) return;
    const layout = getNYRBLayout(context);
    const x = layout.x * scale;
    const top = layout.top * scale;
    const width = layout.width * scale;
    const height = layout.height * scale;

    if (!state.isPhotoLoaded) {
        context.fillStyle = state.nyrbColors.background;
        context.fillRect(0, 0, config.canvas.width * scale, config.canvas.height * scale);
    }

    context.fillStyle = state.nyrbColors.background;
    context.strokeStyle = state.nyrbColors.border;
    context.lineWidth = 2 * scale;
    context.fillRect(x, top, width, height);
    context.strokeRect(x, top, width, height);
}

function drawNYRBText(context, scale) {
    const layout = getNYRBLayout(context);
    const centerX = config.canvas.width / 2;
    context.save();
    context.scale(scale, scale);
    context.textAlign = 'center';
    context.textBaseline = 'alphabetic';
    context.fillStyle = state.nyrbColors.title;
    context.font = layout.titleFont;
    layout.titleLines.forEach((line, index) => {
        context.fillText(line, centerX, layout.titleBaselines[index]);
    });

    context.font = layout.authorFont;
    context.fillStyle = state.nyrbColors.author;
    layout.authorLines.forEach((line, index) => {
        context.fillText(line, centerX, layout.authorBaselines[index]);
    });

    context.strokeStyle = state.nyrbColors.border;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(layout.x + 24, layout.dividerY);
    context.lineTo(layout.x + layout.width - 24, layout.dividerY);
    context.stroke();

    context.font = layout.creditFont;
    context.fillStyle = state.nyrbColors.border;
    layout.creditLabelLines.forEach((line, index) => {
        context.fillText(line, centerX, layout.creditLabelBaselines[index]);
    });

    context.font = layout.creditNameFont;
    layout.creditNameLines.forEach((line, index) => {
        context.fillText(line, centerX, layout.creditNameBaselines[index]);
    });
    context.restore();
}

function getPrincetonLayout(context) {
    const { author, coauthor, title, subtitle } = getInputValues();
    const titleFont = "38px 'Capitolium', serif";
    const authorFont = "18px 'Capitolium', serif";
    const subtitleFont = "21px 'MrsEavesItalic', serif";
    const contentWidth = config.canvas.width - 44;

    context.save();
    context.font = authorFont;
    const authorLines = [author, coauthor].filter(Boolean).flatMap(name =>
        wrapCanvasText(context, name.trim().toLocaleUpperCase(), contentWidth)
    );
    context.font = titleFont;
    const titleLines = wrapCanvasText(context, title.trim(), 350);
    context.font = subtitleFont;
    const subtitleLines = wrapCanvasText(context, subtitle.trim(), 270);
    context.restore();

    const authorLineHeight = 24;
    const authorStartY = 184 - Math.max(0, authorLines.length - 1) * authorLineHeight;
    const titleStartY = 250;
    const subtitleStartY = titleStartY + Math.max(1, titleLines.length) * 43;

    return {
        authorLines,
        authorStartY,
        authorLineHeight,
        authorFont,
        titleLines,
        titleStartY,
        titleFont,
        subtitleLines,
        subtitleStartY,
        subtitleFont
    };
}

function drawPrincetonTemplate(context, scale) {
    context.fillStyle = '#C3CAD2';
    context.fillRect(0, 0, config.canvas.width * scale, 204 * scale);
    context.fillStyle = '#C6B89C';
    context.fillRect(0, 204 * scale, config.canvas.width * scale, 362 * scale);
    context.fillStyle = '#FFB13D';
    context.fillRect(0, 566 * scale, config.canvas.width * scale, 209 * scale);

    context.save();
    context.scale(scale, scale);
    context.fillStyle = '#FFFFFF';
    context.font = "38px 'Capitolium', serif";
    context.textBaseline = 'alphabetic';
    context.fillText('P', 18, 733);
    context.fillStyle = '#35261C';
    context.font = "11px 'Capitolium', serif";
    context.fillText('PRINCETON LEGACY LIBRARY', 60, 718);
    context.restore();
}

function drawPrincetonText(context, scale) {
    const layout = getPrincetonLayout(context);
    context.save();
    context.scale(scale, scale);
    context.fillStyle = '#292018';
    context.textAlign = 'left';
    context.textBaseline = 'alphabetic';

    context.font = layout.authorFont;
    layout.authorLines.forEach((line, index) => {
        context.fillText(line, 22, layout.authorStartY + index * layout.authorLineHeight);
    });

    context.font = layout.titleFont;
    layout.titleLines.forEach((line, index) => {
        context.fillText(line, 22, layout.titleStartY + index * 43);
    });

    context.font = layout.subtitleFont;
    layout.subtitleLines.forEach((line, index) => {
        context.fillText(line, 22, layout.subtitleStartY + index * 25);
    });
    context.restore();
}

function getModernPenguinLayout(context) {
    const { author, title, subtitle } = getInputValues();
    const fontFamily = "'TeXGyreAdventorRegular', 'FuturaPTW01-Book', 'FuturaStd-Medium', sans-serif";
    const maxWidth = config.canvas.width - 40;

    context.save();
    const fitTextBlock = (text, maxSize, minSize, maxLines) => {
        let fontSize = minSize;
        let lines = [];

        for (let size = maxSize; size >= minSize; size--) {
            context.font = `${size}px ${fontFamily}`;
            lines = wrapCanvasText(context, text.trim(), maxWidth);
            fontSize = size;
            if (lines.length <= maxLines) break;
        }

        return { lines, font: `${fontSize}px ${fontFamily}`, fontSize };
    };

    const authorBlock = fitTextBlock(author, 100, 56, 3);
    const titleBlock = fitTextBlock(title, 72, 42, 3);
    const subtitleBlock = fitTextBlock(subtitle, 28, 18, 2);
    context.restore();

    const authorLineHeight = Math.round(authorBlock.fontSize * 0.95);
    const titleLineHeight = Math.round(titleBlock.fontSize * 1.04);
    const subtitleLineHeight = Math.round(subtitleBlock.fontSize * 1.15);
    const authorLastY = authorBlock.lines.length > 1 ? 342 : authorBlock.lines.length ? 326 : 0;
    const authorStartY = authorBlock.lines.length
        ? authorLastY - (authorBlock.lines.length - 1) * authorLineHeight
        : 0;
    const titleStartY = Math.max(300, authorLastY + 90);

    return {
        authorLines: authorBlock.lines,
        authorStartY,
        authorLineHeight,
        authorFont: authorBlock.font,
        titleLines: titleBlock.lines,
        titleStartY,
        titleFont: titleBlock.font,
        titleLineHeight,
        subtitleLines: subtitleBlock.lines,
        subtitleStartY: titleStartY + Math.max(1, titleBlock.lines.length) * titleLineHeight + 8,
        subtitleFont: subtitleBlock.font,
        subtitleLineHeight
    };
}

function drawModernPenguinTemplate(context, scale) {
    if (!state.isPhotoLoaded) {
        context.fillStyle = '#303238';
        context.fillRect(0, 0, config.canvas.width * scale, config.canvas.height * scale);
    }

    if (penguinLogoImg.complete && penguinLogoImg.naturalWidth > 0) {
        const logoWidth = 32 * scale;
        const logoHeight = logoWidth * (300 / 236.087);
        context.drawImage(
            penguinLogoImg,
            (config.canvas.width - 20) * scale - logoWidth,
            (config.canvas.height - 95) * scale,
            logoWidth,
            logoHeight
        );
    }

    context.save();
    context.scale(scale, scale);
    context.fillStyle = '#FFFFFF';
    context.textBaseline = 'alphabetic';
    context.textAlign = 'left';
    context.font = "13px 'TeXGyreAdventorBold', 'Banner', 'FuturaPT-Heavy', sans-serif";
    if ('letterSpacing' in context) context.letterSpacing = '4px';
    context.fillText('MODERN CLASSICS', 24, 741);
    context.restore();
}

function drawModernPenguinText(context, scale) {
    const layout = getModernPenguinLayout(context);
    context.save();
    context.scale(scale, scale);
    context.textAlign = 'left';
    context.textBaseline = 'alphabetic';
    context.shadowColor = 'rgba(0, 0, 0, 0.35)';
    context.shadowBlur = 3;
    context.shadowOffsetY = 1;

    context.fillStyle = '#FFFFFF';
    context.font = layout.authorFont;
    layout.authorLines.forEach((line, index) => {
        context.fillText(line, 20, layout.authorStartY + index * layout.authorLineHeight);
    });

    context.fillStyle = '#DCE1E4';
    context.font = layout.titleFont;
    layout.titleLines.forEach((line, index) => {
        context.fillText(line, 22, layout.titleStartY + index * layout.titleLineHeight);
    });

    context.fillStyle = '#FFFFFF';
    context.font = layout.subtitleFont;
    layout.subtitleLines.forEach((line, index) => {
        context.fillText(line, 24, layout.subtitleStartY + index * layout.subtitleLineHeight);
    });
    context.restore();
}

function drawTemplate(context = ctx.bg, scale = 1, clear = true) {
    if (!context) return;

    if (clear) {
        context.clearRect(0, 0, config.canvas.width * scale, config.canvas.height * scale);
    }

    context.save();

    if (state.brand === BRAND_NYRB) {
        drawNYRBFrame(context, scale);
    } else if (state.brand === BRAND_PRINCETON) {
        drawPrincetonTemplate(context, scale);
    } else if (state.brand === BRAND_PENGUIN && state.penguinStyle === PENGUIN_STYLE_MODERN) {
        drawModernPenguinTemplate(context, scale);
    } else if (state.brand === BRAND_PENGUIN) {
        context.fillStyle = '#000000';
        context.fillRect(0, Math.round(533 * scale), config.canvas.width * scale, (config.canvas.height - 533) * scale);

        const bannerY = Math.round(533 * scale);
        const bannerHeight = Math.round(38 * scale);
        context.fillStyle = '#FFFFFF';
        context.fillRect(0, bannerY, config.canvas.width * scale, bannerHeight);

        const isSpanish = document.documentElement.lang === 'es' || localStorage.getItem('i18nextLng')?.startsWith('es');
        const txtPenguin = "PENGUIN";
        const txtClassics = isSpanish ? "CLÁSICOS" : "CLASSICS";

        context.fillStyle = '#000000';
        context.textBaseline = 'middle';
        context.font = `${Math.round(11 * scale)}px 'Banner', 'FuturaPT-Heavy', sans-serif`;

        if ('letterSpacing' in context) {
            context.letterSpacing = `${Math.round(11 * 0.94 * scale)}px`;
        }
        context.textAlign = 'right';
        context.fillText(txtPenguin, Math.round(220 * scale), Math.round(bannerY + bannerHeight / 2));

        if ('letterSpacing' in context) {
            context.letterSpacing = `${Math.round(11 * 0.85 * scale)}px`;
        }
        context.textAlign = 'left';
        context.fillText(txtClassics, Math.round(290 * scale), Math.round(bannerY + bannerHeight / 2));

        if (penguinLogoImg.complete && penguinLogoImg.naturalWidth > 0) {
            const logoWidth = Math.round(28 * scale);
            const logoHeight = Math.round(35 * scale);
            context.drawImage(
                penguinLogoImg,
                Math.round(((config.canvas.width - 28) / 2) * scale),
                Math.round(bannerY + (bannerHeight - logoHeight) / 2),
                logoWidth,
                logoHeight
            );
        }
    } else if (state.brand === BRAND_OXFORD) {
        const bottomMargin = Math.round(64 * scale);
        const containerHeight = (config.canvas.height - 533) * scale - bottomMargin;

        context.fillStyle = '#FFFFFF';
        context.fillRect(0, Math.round(530 * scale), config.canvas.width * scale, containerHeight);

        if (oxfordLogoImg.complete && oxfordLogoImg.naturalWidth > 0) {
            const logoX = Math.round(41 * scale);
            const logoY = Math.round(672 * scale);
            const logoWidth = Math.round(255 * scale);
            const logoHeight = Math.round(logoWidth * (24 / 555));

            context.drawImage(oxfordLogoImg, logoX, logoY, logoWidth, logoHeight);
        }
    } else if (state.isTemplateLoaded) {
        context.drawImage(state.templateImg, 0, 0, config.canvas.width * scale, config.canvas.height * scale);
    }

    context.restore();
}

function updateCoverPhoto(context = ctx.photo, scale = 1, clear = true) {
    if (!context) return;

    if (clear) {
        context.clearRect(0, 0, config.canvas.width * scale, config.canvas.height * scale);
    }

    if (state.isPhotoLoaded && state.originalFit.width > 0) {
        const base = state.originalFit;
        const transform = state.transform;

        const scaledWidth = base.width * transform.scale * scale;
        const scaledHeight = base.height * transform.scale * scale;

        const centerX = (base.x + base.width / 2) * scale;
        const centerY = (base.y + base.height / 2) * scale;

        const drawX = centerX - scaledWidth / 2 + transform.panX * scale;
        const drawY = centerY - scaledHeight / 2 + transform.panY * scale;

        context.drawImage(
            state.coverPhoto,
            Math.round(drawX),
            Math.round(drawY),
            Math.round(scaledWidth),
            Math.round(scaledHeight)
        );
    }
}

function updateText(context = ctx.main, scale = 1, clear = true) {
    if (!context) return;

    if (clear) {
        context.clearRect(0, 0, config.canvas.width * scale, config.canvas.height * scale);
    }

    if (state.brand) {
        if (state.brand === BRAND_NYRB) {
            drawNYRBText(context, scale);
            return;
        }
        if (state.brand === BRAND_PRINCETON) {
            drawPrincetonText(context, scale);
            return;
        }
        if (state.brand === BRAND_PENGUIN && state.penguinStyle === PENGUIN_STYLE_MODERN) {
            drawModernPenguinText(context, scale);
            return;
        }

        const { author, title, subtitle } = getInputValues();
        drawAuthor(author, context, scale);
        drawTitle(title, context, scale);
        drawSubtitle(subtitle, context, scale);
    }
}

function syncNYRBColorControl(colorName) {
    const colorInput = document.getElementById(`nyrb_${colorName}_color`);
    const hexInput = document.querySelector(`.nyrb-hex-input[data-color-id="nyrb_${colorName}_color"]`);
    if (colorInput) colorInput.value = state.nyrbColors[colorName];
    if (hexInput) {
        hexInput.value = state.nyrbColors[colorName].toUpperCase();
        hexInput.setCustomValidity('');
    }
}

function updateNYRBColor(colorName, color) {
    state.nyrbColors[colorName] = color.toUpperCase();
    syncNYRBColorControl(colorName);
    queueTextRender();
}

function hslToHex(hue, saturation, lightness) {
    const h = ((hue % 360) + 360) % 360;
    const s = saturation / 100;
    const l = lightness / 100;
    const chroma = (1 - Math.abs(2 * l - 1)) * s;
    const x = chroma * (1 - Math.abs((h / 60) % 2 - 1));
    const match = l - chroma / 2;
    const channels = h < 60 ? [chroma, x, 0]
        : h < 120 ? [x, chroma, 0]
            : h < 180 ? [0, chroma, x]
                : h < 240 ? [0, x, chroma]
                    : h < 300 ? [x, 0, chroma]
                        : [chroma, 0, x];

    return `#${channels.map(channel =>
        Math.round((channel + match) * 255).toString(16).padStart(2, '0')
    ).join('')}`.toUpperCase();
}

function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

function generateNYRBPalette() {
    const hue = Math.random() * 360;
    const authorHue = hue + [30, 150, 210, 330][Math.floor(Math.random() * 4)];
    const darkLabel = Math.random() < 0.3;
    const labelHue = hue + randomBetween(-16, 16);
    const labelSaturation = darkLabel ? randomBetween(38, 58) : randomBetween(12, 32);
    const labelLightness = darkLabel ? randomBetween(11, 20) : randomBetween(91, 97);
    const textLightness = darkLabel ? randomBetween(74, 88) : randomBetween(18, 25);
    const textSaturation = randomBetween(48, 76);
    const authorLightness = darkLabel ? randomBetween(72, 87) : randomBetween(18, 25);

    return {
        background: hslToHex(labelHue, labelSaturation, labelLightness),
        border: hslToHex(hue, textSaturation, textLightness),
        title: hslToHex(hue, textSaturation, textLightness),
        author: hslToHex(authorHue, randomBetween(42, 70), authorLightness)
    };
}

function randomizeNYRBPalette() {
    state.nyrbColors = generateNYRBPalette();
    Object.keys(state.nyrbColors).forEach(syncNYRBColorControl);
    queueTextRender();
}

function switchBrand(brandName) {
    if (!config.brands[brandName] || state.brand === brandName) return;

    state.brand = brandName;
    state.isTemplateLoaded = false;
    updateBrandUI(brandName);

    if (ctx.bg) ctx.bg.clearRect(0, 0, config.canvas.width, config.canvas.height);

    if (brandName === BRAND_PENGUIN || brandName === BRAND_OXFORD ||
        brandName === BRAND_NYRB || brandName === BRAND_PRINCETON) {
        state.isTemplateLoaded = true;
        drawTemplate();
    } else {
        state.templateImg.src = `template_${brandName}.png`;
    }

    state.authorColor = getBrandConfig().authorColor;
    if (state.isPhotoLoaded) {
        fitImageProportionally(state.coverPhoto.naturalWidth, state.coverPhoto.naturalHeight);
    }
    updateText();
}

function setPenguinStyle(style) {
    if (state.brand !== BRAND_PENGUIN || !['classics', PENGUIN_STYLE_MODERN].includes(style) ||
        state.penguinStyle === style) return;

    state.penguinStyle = style;
    updatePenguinStyleUI();
    drawTemplate();
    if (state.isPhotoLoaded) {
        fitImageProportionally(state.coverPhoto.naturalWidth, state.coverPhoto.naturalHeight);
    }
    updateText();
}

function changeAuthorColor(color) {
    if (state.brand === BRAND_PENGUIN) {
        state.authorColor = color;
        queueTextRender();
    } else {
        showNotification("Color change is only available for Penguin brand.");
    }
}

/**
 * downloads high-resolution canvas using blobs
 */
function downloadCanvas() {
    const ctxDl = ctx.dl;
    if (!ctxDl || !elements.dlCanvas) {
        showNotification('Error preparing download: Canvas element missing.');
        return;
    }

    const scale = elements.exportSize ? parseInt(elements.exportSize.value, 10) : 1;
    elements.dlCanvas.width = config.canvas.width * scale;
    elements.dlCanvas.height = config.canvas.height * scale;

    ctxDl.imageSmoothingEnabled = true;
    ctxDl.imageSmoothingQuality = 'high';
    ctxDl.clearRect(0, 0, elements.dlCanvas.width, elements.dlCanvas.height);

    updateCoverPhoto(ctxDl, scale, false);
    drawTemplate(ctxDl, scale, false);
    updateText(ctxDl, scale, false);

    elements.dlCanvas.toBlob((blob) => {
        if (!blob) {
            showNotification('Export failed, probably due to a canvas security restriction.');
            return;
        }

        const fileNameBase = getInputValues().title || 'classic-cover';
        const fileName = `${fileNameBase.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;

        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = fileName;
        link.click();

        // release blob URL reference immediately after download triggers
        setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        showNotification('Downloading your cover!');
    }, 'image/png');
}

function applyZoom() {
    if (!elements.zoomRange || !elements.zoomValueSpan) return;
    const scaleValue = parseInt(elements.zoomRange.value, 10);
    state.transform.scale = scaleValue / 100;
    elements.zoomValueSpan.textContent = `${scaleValue}%`;
    updatePanRange();
    queuePhotoRender();
}

function applyPan() {
    if (!elements.panXRange || !elements.panYRange || !elements.panXValueSpan || !elements.panYValueSpan) return;
    state.transform.panX = parseInt(elements.panXRange.value, 10);
    state.transform.panY = parseInt(elements.panYRange.value, 10);
    elements.panXValueSpan.textContent = state.transform.panX;
    elements.panYValueSpan.textContent = state.transform.panY;
    queuePhotoRender();
}

function updatePanRange() {
    const scale = state.transform.scale;
    const extraRange = Math.floor((scale - 1) * 200);
    const panLimit = 100 + Math.max(0, extraRange);

    elements.panXRange.min = -panLimit;
    elements.panXRange.max = panLimit;
    elements.panYRange.min = -panLimit;
    elements.panYRange.max = panLimit;
}

function resetImageTransform() {
    state.transform = { scale: 1.0, panX: 0, panY: 0 };

    if (elements.zoomRange) elements.zoomRange.value = 100;
    if (elements.panXRange) elements.panXRange.value = 0;
    if (elements.panYRange) elements.panYRange.value = 0;
    if (elements.zoomValueSpan) elements.zoomValueSpan.textContent = '100%';
    if (elements.panXValueSpan) elements.panXValueSpan.textContent = '0';
    if (elements.panYValueSpan) elements.panYValueSpan.textContent = '0';

    queuePhotoRender();
}

function fitImageProportionally(imgWidth, imgHeight) {
    if (imgWidth <= 0 || imgHeight <= 0) return;

    const targetWidth = config.canvas.width;
    const usesFullCover = state.brand === BRAND_NYRB ||
        (state.brand === BRAND_PENGUIN && state.penguinStyle === PENGUIN_STYLE_MODERN);
    const targetPhotoHeight = usesFullCover ? config.canvas.height : config.photoArea.height;
    const targetPhotoYOffset = config.photoArea.yOffset;

    const imageRatio = imgWidth / imgHeight;
    const targetRatio = targetWidth / targetPhotoHeight;

    let fitWidth, fitHeight;

    if (imageRatio >= targetRatio) {
        fitHeight = targetPhotoHeight;
        fitWidth = fitHeight * imageRatio;
    } else {
        fitWidth = targetWidth;
        fitHeight = fitWidth / imageRatio;
    }

    state.originalFit = {
        x: (targetWidth - fitWidth) / 2,
        y: targetPhotoYOffset + (targetPhotoHeight - fitHeight) / 2,
        width: fitWidth,
        height: fitHeight
    };

    resetImageTransform();
}

/**
 * loads image directly into state.coverPhoto
 */
function loadImageFromBlob(blob, displayName = 'Image') {
    if (!blob?.type?.startsWith('image/')) {
        showNotification('Invalid image format. Please select an image.');
        return;
    }

    if (state.activePhotoObjectURL) {
        URL.revokeObjectURL(state.activePhotoObjectURL);
    }

    state.activePhotoObjectURL = URL.createObjectURL(blob);

    state.coverPhoto.onload = () => {
        state.isPhotoLoaded = true;
        fitImageProportionally(state.coverPhoto.naturalWidth, state.coverPhoto.naturalHeight);

        if (elements.fileName) elements.fileName.textContent = displayName;
        if (elements.imageStatusBar) elements.imageStatusBar.style.display = 'flex';
        queuePhotoRender();
    };

    state.coverPhoto.onerror = () => {
        showNotification('Error loading image.');
        clearLoadedImage();
    };

    state.coverPhoto.src = state.activePhotoObjectURL;
}

/**
 * fetch helper with AbortController timeout to prevent hanging connections
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const response = await fetch(url, { ...options, signal: controller.signal });
        clearTimeout(timeoutId);
        return response;
    } catch (err) {
        clearTimeout(timeoutId);
        throw err;
    }
}

async function fetchSafeImageBlob(url) {
    // direct CORS fetch
    try {
        const res = await fetchWithTimeout(url, { mode: 'cors' });
        if (res.ok) {
            const blob = await res.blob();
            if (blob.type.startsWith('image/')) return blob;
        }
    } catch (e) {
        console.warn('Direct fetch failed. Retrying with image proxy...', e);
    }

    // high performance image proxy (wsrv.nl)
    try {
        const proxyUrl = `https://wsrv.nl/?url=${encodeURIComponent(url)}&output=webp`;
        const res = await fetchWithTimeout(proxyUrl);
        if (res.ok) {
            const blob = await res.blob();
            if (blob.type.startsWith('image/') || blob.size > 0) return blob;
        }
    } catch (e) {
        console.warn('Proxy fallback 1 failed. Trying CORS proxy...', e);
    }

    // general CORS proxy fallback (corsproxy.io)
    try {
        const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(url)}`;
        const res = await fetchWithTimeout(proxyUrl);
        if (res.ok) {
            const blob = await res.blob();
            if (blob.type.startsWith('image/') || blob.size > 0) return blob;
        }
    } catch (e) {
        console.error('All fetch pipelines failed.', e);
    }

    throw new Error('Unable to fetch image. Please save and drop the file directly.');
}

// high-level handler to load an image from any web URL
async function loadImageFromUrl(rawUrl) {
    const url = (rawUrl || '').trim();
    if (!url || !/^https?:\/\//i.test(url)) {
        showNotification('Please enter a valid HTTP/HTTPS image URL.');
        return;
    }

    if (elements.loadUrlButton) {
        elements.loadUrlButton.classList.add('loading');
        elements.loadUrlButton.disabled = true;
    }

    try {
        const blob = await fetchSafeImageBlob(url);
        let displayName = 'Web image';
        try {
            const parsed = new URL(url);
            const pathParts = parsed.pathname.split('/').filter(Boolean);
            displayName = pathParts[pathParts.length - 1] || parsed.hostname;
        } catch { }

        loadImageFromBlob(blob, displayName);
        showNotification('Image loaded successfully!');
        if (elements.imageUrlInput) elements.imageUrlInput.value = '';
    } catch (err) {
        console.error(err);
        showNotification(err.message || 'Error loading image from URL.');
    } finally {
        if (elements.loadUrlButton) {
            elements.loadUrlButton.classList.remove('loading');
            elements.loadUrlButton.disabled = false;
        }
    }
}

// resets the active photo state and cleans canvas
function clearLoadedImage() {
    if (state.activePhotoObjectURL) {
        URL.revokeObjectURL(state.activePhotoObjectURL);
        state.activePhotoObjectURL = null;
    }

    state.isPhotoLoaded = false;
    state.coverPhoto.removeAttribute('src');
    state.originalFit = { x: 0, y: 0, width: 0, height: 0 };

    if (ctx.photo) ctx.photo.clearRect(0, 0, config.canvas.width, config.canvas.height);
    if (elements.fileInput) elements.fileInput.value = '';
    if (elements.imageUrlInput) elements.imageUrlInput.value = '';
    if (elements.imageStatusBar) elements.imageStatusBar.style.display = 'none';
    if (elements.fileName) elements.fileName.textContent = 'No file chosen';

    resetImageTransform();
}

// extracts dropped data
function handleDroppedData(dataTransfer) {
    if (!dataTransfer) return;

    if (dataTransfer.files?.[0]) {
        loadImageFromBlob(dataTransfer.files[0], dataTransfer.files[0].name);
        return;
    }

    const candidateUrl = dataTransfer.getData('text/uri-list') || dataTransfer.getData('text/plain');
    if (candidateUrl && /^https?:\/\//i.test(candidateUrl.trim())) {
        loadImageFromUrl(candidateUrl.trim());
    } else {
        showNotification('No compatible image found in dropped items.');
    }
}

function initEventListeners() {
    // tab toggles
    if (elements.tabDropzone && elements.tabUrl) {
        const setTab = (isDropzone) => {
            elements.tabDropzone.classList.toggle('active', isDropzone);
            elements.tabDropzone.setAttribute('aria-selected', String(isDropzone));
            elements.tabUrl.classList.toggle('active', !isDropzone);
            elements.tabUrl.setAttribute('aria-selected', String(!isDropzone));
            elements.paneDropzone.classList.toggle('active', isDropzone);
            elements.paneUrl.classList.toggle('active', !isDropzone);
            if (!isDropzone && elements.imageUrlInput) elements.imageUrlInput.focus();
        };

        elements.tabDropzone.addEventListener('click', () => setTab(true));
        elements.tabUrl.addEventListener('click', () => setTab(false));
    }

    // dropzone inputs
    if (elements.dropZone && elements.fileInput) {
        elements.dropZone.addEventListener('click', () => elements.fileInput.click());
        elements.dropZone.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                elements.fileInput.click();
            }
        });

        elements.fileInput.addEventListener('change', (e) => {
            if (e.target.files?.[0]) {
                loadImageFromBlob(e.target.files[0], e.target.files[0].name);
            }
        });

        ['dragenter', 'dragover'].forEach(name => {
            elements.dropZone.addEventListener(name, (e) => {
                e.preventDefault();
                elements.dropZone.classList.add('drag-over');
            });
        });

        ['dragleave', 'drop'].forEach(name => {
            elements.dropZone.addEventListener(name, (e) => {
                e.preventDefault();
                elements.dropZone.classList.remove('drag-over');
            });
        });

        elements.dropZone.addEventListener('drop', (e) => handleDroppedData(e.dataTransfer));
    }

    // canvas drop overlay
    if (elements.canvasWrapper && elements.canvasDropOverlay) {
        let dragCounter = 0;

        elements.canvasWrapper.addEventListener('dragenter', (e) => {
            e.preventDefault();
            dragCounter++;
            elements.canvasDropOverlay.classList.add('active');
        });

        elements.canvasWrapper.addEventListener('dragover', (e) => e.preventDefault());

        elements.canvasWrapper.addEventListener('dragleave', (e) => {
            e.preventDefault();
            dragCounter--;
            if (dragCounter <= 0) {
                dragCounter = 0;
                elements.canvasDropOverlay.classList.remove('active');
            }
        });

        elements.canvasWrapper.addEventListener('drop', (e) => {
            e.preventDefault();
            dragCounter = 0;
            elements.canvasDropOverlay.classList.remove('active');
            handleDroppedData(e.dataTransfer);
        });
    }

    // prevent default browser file-open behavior
    window.addEventListener('dragover', (e) => e.preventDefault());
    window.addEventListener('drop', (e) => e.preventDefault());

    // URL input triggers
    if (elements.loadUrlButton && elements.imageUrlInput) {
        elements.loadUrlButton.addEventListener('click', () => loadImageFromUrl(elements.imageUrlInput.value));
        elements.imageUrlInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                loadImageFromUrl(elements.imageUrlInput.value);
            }
        });
    }

    // clear image button
    if (elements.clearImageButton) {
        elements.clearImageButton.addEventListener('click', clearLoadedImage);
    }

    // global paste handling
    window.addEventListener('paste', (e) => {
        const active = document.activeElement;
        if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) {
            return;
        }

        const items = e.clipboardData?.items;
        if (!items) return;

        for (const item of items) {
            if (item.type.startsWith('image/')) {
                const file = item.getAsFile();
                if (file) {
                    loadImageFromBlob(file, 'Pasted image');
                    showNotification('Pasted image applied!');
                    return;
                }
            }
        }

        const pastedText = e.clipboardData?.getData('text')?.trim();
        if (pastedText && /^https?:\/\/.+/i.test(pastedText)) {
            loadImageFromUrl(pastedText);
        }
    });

    // transform range listeners
    if (elements.zoomRange) elements.zoomRange.addEventListener('input', applyZoom);
    if (elements.panXRange) elements.panXRange.addEventListener('input', applyPan);
    if (elements.panYRange) elements.panYRange.addEventListener('input', applyPan);
    if (elements.resetImageButton) elements.resetImageButton.addEventListener('click', resetImageTransform);

    // brand and palette listeners
    elements.brandButtons.forEach(btn => {
        btn.addEventListener('click', () => switchBrand(btn.dataset.brand));
    });

    elements.penguinStyleButtons.forEach(btn => {
        btn.addEventListener('click', () => setPenguinStyle(btn.dataset.style));
    });

    elements.colorButtons.forEach(btn => {
        btn.addEventListener('click', () => changeAuthorColor(btn.dataset.color));
    });

    elements.nyrbColorInputs.forEach(input => {
        input.addEventListener('input', () => {
            const colorName = input.id.replace(/^nyrb_/, '').replace(/_color$/, '');
            updateNYRBColor(colorName, input.value);
        });
    });

    elements.nyrbHexInputs.forEach(input => {
        const colorName = input.dataset.colorId.replace(/^nyrb_/, '').replace(/_color$/, '');
        input.addEventListener('input', () => {
            const value = input.value.trim();
            if (/^#?[0-9a-f]{6}$/i.test(value)) {
                input.setCustomValidity('');
                updateNYRBColor(colorName, value.startsWith('#') ? value : `#${value}`);
            } else {
                input.setCustomValidity('Enter a six-digit hex color, such as #AABBCC.');
            }
        });
        input.addEventListener('change', () => {
            if (input.validity.customError) {
                showNotification('Please enter a valid six-digit hex color.');
                syncNYRBColorControl(colorName);
            }
        });
    });

    if (elements.randomizeNYRBColors) {
        elements.randomizeNYRBColors.addEventListener('click', randomizeNYRBPalette);
    }

    const handleTextInput = (e) => {
        if (e.target.tagName === 'INPUT') queueTextRender();
    };
    if (elements.penguinInputs) elements.penguinInputs.addEventListener('input', handleTextInput);
    if (elements.oxfordInputs) elements.oxfordInputs.addEventListener('input', handleTextInput);
    if (elements.nyrbInputs) elements.nyrbInputs.addEventListener('input', handleTextInput);
    if (elements.princetonInputs) elements.princetonInputs.addEventListener('input', handleTextInput);

    if (elements.downloadButton) elements.downloadButton.addEventListener('click', downloadCanvas);

    // template and cover load listeners
    state.templateImg.onload = () => {
        state.isTemplateLoaded = true;
        drawTemplate();
    };
    state.templateImg.onerror = () => {
        showNotification('Error loading background template.');
        state.isTemplateLoaded = false;
    };

    if (document.fonts) {
        document.fonts.forEach(font => font.load());

        document.fonts.addEventListener('loadingdone', () => {
            if (state.brand === BRAND_PENGUIN || state.brand === BRAND_OXFORD ||
                state.brand === BRAND_NYRB || state.brand === BRAND_PRINCETON) {
                drawTemplate();
                updateText();
            }
        });
    }
}

function init() {
    // populate elements inside DOMContentLoaded to guarantee existence
    elements = {
        canvas: document.getElementById('canvas'),
        photoCanvas: document.getElementById('photo_canvas'),
        bgCanvas: document.getElementById('bg_canvas'),
        dlCanvas: document.getElementById('dl_canvas'),
        canvasWrapper: document.getElementById('canvas-wrapper'),
        canvasDropOverlay: document.getElementById('canvas-drop-overlay'),

        tabDropzone: document.getElementById('tab-dropzone'),
        tabUrl: document.getElementById('tab-url'),
        paneDropzone: document.getElementById('pane-dropzone'),
        paneUrl: document.getElementById('pane-url'),
        dropZone: document.getElementById('drop-zone'),
        fileInput: document.getElementById('file_input'),
        imageUrlInput: document.getElementById('image_url_input'),
        loadUrlButton: document.getElementById('load_url_button'),
        imageStatusBar: document.getElementById('image-status-bar'),
        fileName: document.getElementById('file-name'),
        clearImageButton: document.getElementById('clear_image_button'),

        zoomRange: document.getElementById('zoom_range'),
        panXRange: document.getElementById('pan_x_range'),
        panYRange: document.getElementById('pan_y_range'),
        zoomValueSpan: document.getElementById('zoom_value'),
        panXValueSpan: document.getElementById('pan_x_value'),
        panYValueSpan: document.getElementById('pan_y_value'),
        resetImageButton: document.getElementById('reset_image_button'),
        downloadButton: document.getElementById('download-button'),
        notification: document.getElementById('notification'),
        brandButtons: document.querySelectorAll('.brand-button'),
        penguinStyleButtons: document.querySelectorAll('.penguin-style-button'),
        penguinInputs: document.getElementById('penguin-inputs'),
        oxfordInputs: document.getElementById('oxford-inputs'),
        nyrbInputs: document.getElementById('nyrb-inputs'),
        princetonInputs: document.getElementById('princeton-inputs'),
        colorButtons: document.querySelectorAll('#penguin-inputs .color-button'),
        nyrbColorInputs: document.querySelectorAll('#nyrb-inputs input[type="color"]'),
        nyrbHexInputs: document.querySelectorAll('#nyrb-inputs .nyrb-hex-input'),
        randomizeNYRBColors: document.getElementById('randomize-nyrb-colors'),
        exportSize: document.getElementById('export_size'),

        // pre-cached inputs
        inputs: {
            [BRAND_PENGUIN]: {
                author: document.getElementById('penguin_author'),
                title: document.getElementById('penguin_title'),
                subtitle: document.getElementById('penguin_subtitle')
            },
            [BRAND_OXFORD]: {
                author: document.getElementById('oxford_author'),
                title: document.getElementById('oxford_title'),
                subtitle: document.getElementById('oxford_subtitle')
            },
            [BRAND_NYRB]: {
                author: document.getElementById('nyrb_author'),
                title: document.getElementById('nyrb_title'),
                subtitle: document.getElementById('nyrb_subtitle')
            },
            [BRAND_PRINCETON]: {
                author: document.getElementById('princeton_author'),
                coauthor: document.getElementById('princeton_coauthor'),
                title: document.getElementById('princeton_title'),
                subtitle: document.getElementById('princeton_subtitle')
            }
        }
    };

    ctx = {
        main: getContext(elements.canvas),
        photo: getContext(elements.photoCanvas),
        bg: getContext(elements.bgCanvas),
        dl: getContext(elements.dlCanvas)
    };

    if (!Object.values(ctx).every(Boolean)) {
        showNotification("Jinkies! Canvas features not supported or failed to initialize.");
        const controls = document.getElementById('controls');
        if (controls) {
            controls.style.pointerEvents = 'none';
            controls.style.opacity = '0.5';
        }
        return;
    }

    const setCanvasDimensions = (canvas) => {
        if (!canvas) return;
        canvas.width = config.canvas.width;
        canvas.height = config.canvas.height;
    };

    setCanvasDimensions(elements.canvas);
    setCanvasDimensions(elements.photoCanvas);
    setCanvasDimensions(elements.bgCanvas);
    setCanvasDimensions(elements.dlCanvas);

    initEventListeners();
    switchBrand(BRAND_PENGUIN);

    console.log("quibble initialized.");
}

document.addEventListener('DOMContentLoaded', init);
