// Динамические страницы (из данных API): категории, товары, обзоры.
// paths идут в sitemap (вместо global.generatedPaths).

function categoriesGen( baseTemplateParameters, {categories,  products, dModels, gallery, markdown, galleryVikingSpecified}, paths) {
    function generateCategoryPage(category) {
        const { textId, linkPath, categoryName, categoryDesc, categoryDescAi,	posterSm,	isPublished, is_custom_template_file }  = category;
        
        const categoryProducts = products.filter(p => p.categoryTextId === category.textId); // .map(i=> ({...i, posterSm, catLinkPath: linkPath})); 
        const categoryImages = gallery.filter(i => i.consumersIds.includes('gallery') && i.consumersIds.includes(category.textId));

        //прокинули в каждый товар постер с категории
        //может добавить фильтр isPublished??
        
        const dateNow = (new Date()).toString();
        paths.push({ path: `/${linkPath}/`, lastmod: dateNow, priority: 0.9, changefreq: 'monthly' });
        
        return {
            templateParameters: { 
                ...baseTemplateParameters,
                categoryData: category,
                categoryProducts,
                
                dModels,
                gallery,
                galleryVikingSpecified,
                categoryImages,
                markdown, //функция
            },
            title: categoryName,
            meta: {
            // keywords: seoKeywords,
            // description: categoryDescAi,
            },
            filename: `${linkPath}/index.html`,
            template: `./src/${is_custom_template_file || "_category.html"}`, // путь к файлу index.html
            chunks: [ "smoother", "category", "all", "popupImage"],
        };
    }

    return categories.map(category=> generateCategoryPage(category))
}


function reviewsGen(baseTemplateParameters, {reviews}, paths) {

    function generateReviewPage(baseTemplateParameters, review) {
        const dateNow = (new Date()).toString();
        paths.push({ path: `/catalog/reviews/${review.text_id}/`, lastmod: dateNow, priority: 0.9, changefreq: 'monthly' });
        return {
            templateParameters: { 
                ...baseTemplateParameters,
                review
            },
            title: review.title,
            meta: {
                keywords: review.seo_keywords,
                description: review.seo_description,
            },
            filename: `catalog/reviews/${review.text_id}/index.html`,
            template: "./src/_review.html", // путь к файлу index.html
            chunks: [ "smoother",  "all", "reviews"],
        };
    }
    return reviews.map(review=> generateReviewPage(baseTemplateParameters,review ))
}

// --- ПРОДУКТ --- //

function productsGen(baseTemplateParameters, all_params, paths) {
    
    const  {products, categories, drawings, isDevServer, gallery, dModels,  charsSequence,  charsTitleDict,  charsMeasureDict, markdown, generateProductDesc} = all_params;

    function generateProductPage(product) {

        const {	title_my,	seoKeywordsMy,	seoDescription} = product;

        const categoryInfo = categories.find(i=> i.textId === product.categoryTextId);

        const dateNow = (new Date()).toString();
        paths.push({ path: `/${product.link_path}`, lastmod: dateNow, priority: 0.9, changefreq: 'monthly' });
        
        //нет картинки в карточках товаров
        return {
            templateParameters: { 
                ...baseTemplateParameters,
                productData: product,
                drawings: drawings,
                gallery,
                charsSequence,  charsTitleDict,  charsMeasureDict, // потом перенесем в БД
                categoryInfo,
                dModels,
                markdown, //функция
                generateProductDesc, //функция
            },
            title: title_my,
            meta: {
                keywords: seoKeywordsMy,
                description: seoDescription,
            },
            filename: `${product.link_path}`,
            template: "./src/_product.html", // путь к файлу index.html
            chunks: ["product", "productPopups", "productCart", "all"],
        };
    } 

    return products.map(product =>  generateProductPage(product));
}


export function dynamicPagesGen(baseTemplateParameters, all_params) {
    const paths = [];
    // порядок как в webpack: категории, товары, обзоры
    const pagesInfo = [
        ...categoriesGen(baseTemplateParameters, all_params, paths),
        ...productsGen(baseTemplateParameters, all_params, paths),
        ...reviewsGen(baseTemplateParameters, all_params, paths),
    ];

    return {
        metadata: pagesInfo.map(i => ({chunks: i.chunks, filename: i.filename || null})),
        pages: pagesInfo.map(i => ({...i, chunks: [...i.chunks, "cookieApprove"]})),
        paths,
    }
}
