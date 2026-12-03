


export default function Photo( { photoData, count }) {
    if (!photoData) return null

    
    const photoId = photoData.id
    const photoName = photoData.title
    const photoSrc = photoData.src + photoId

    return(
        <>
            <div>
                <img id={"photo" + photoId} src={photoSrc} alt={photoName} />
            </div> 
        </> 
    )
}