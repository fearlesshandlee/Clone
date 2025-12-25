import multer from 'multer';

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits:{fileSize:5*1024*1024},
});

export default upload;

// multet({storage ->where to store data file in this case RAM })

// multer.memoryStorage -> tempary file store on RAM buffere sotrae 
// multer.diskStorage-> permanent file store on local machine memory 