import PropTypes from "prop-types";
import { Container } from "@medusajs/ui";
import { normalizeImageUrl } from "@lib/util/image-url";

const ImageGallery = ({ images }) => {
  return (
    <div className="relative w-full">
      <div
        className="grid grid-cols-2 grid-rows-2 gap-2 w-full"
        style={{ aspectRatio: "3 / 3" }}
      >
        {images.slice(0, 4).map((image, index) => (
          <Container
            key={image.id}
            className="relative rounded-[0px] shadow-elevation-card-rest-none aspect-[29/29] w-full overflow-hidden "
            id={image.id}
          >
            {!!image.url && (
              <img
                style={{ height: "100%" }}
                src={normalizeImageUrl(image.url)}
                alt={`Product image ${index + 1}`}
                className={
                  "absolute inset-0 rounded-[0px] w-full" +
                  (image.url === "/images/comming.png" ? "" : " object-cover")
                }
              />
            )}
          </Container>
        ))}
      </div>
    </div>
  );
};

ImageGallery.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      url: PropTypes.string,
    })
  ).isRequired,
};

export default ImageGallery;
