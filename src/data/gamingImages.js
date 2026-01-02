export const gamingCarImages = [
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop", // sports car sunset
  "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1600&auto=format&fit=crop", // drift racing car night
  "https://images.unsplash.com/photo-1530041539828-114de669390a?q=80&w=1600&auto=format&fit=crop", // speed car tunnel
  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1600&auto=format&fit=crop", // arcade racer setup
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1600&auto=format&fit=crop", // classic racing car
  "https://images.unsplash.com/photo-1485463611309-9c3493d76b99?q=80&w=1600&auto=format&fit=crop", // racing car track
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1600&auto=format&fit=crop", // gaming setup
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1600&auto=format&fit=crop", // racing car
  "https://images.unsplash.com/photo-1549921296-3a6b51177d1a?q=80&w=1600&auto=format&fit=crop", // gaming car
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1600&auto=format&fit=crop", // racing car speed
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1600&auto=format&fit=crop", // car racing
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop", // racing car track
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1600&auto=format&fit=crop", // sports car
  "https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1600&auto=format&fit=crop", // racing car night
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1600&auto=format&fit=crop", // gaming car setup
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=1600&auto=format&fit=crop", // racing car speed
  "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1600&auto=format&fit=crop", // sports car racing
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1600&auto=format&fit=crop", // racing car track
  "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1600&auto=format&fit=crop", // gaming car
  "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?q=80&w=1600&auto=format&fit=crop", // racing car speed
];

// Function to get a random image from the array
export const getRandomGamingImage = () => {
  const randomIndex = Math.floor(Math.random() * gamingCarImages.length);
  return gamingCarImages[randomIndex];
};
