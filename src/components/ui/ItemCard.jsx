import { IconDownload } from "@tabler/icons";

const ItemCard = ({
  productlink,
  imglink,
  imgalt,
  title,
  amount,
  download,
}) => {
  return (
    <a href={productlink} rel="noreferrer" target="_blank">
      <section className="flex flex-col min-w-[150px]  transition ease-in-out delay-150 duration-300 hover:scale-105">
        <img src={imglink} alt={imgalt} className="rounded-[8px]" />
        <div className="flex gap-[12px] justify-between items-center mt-[16px]">
          <div className="body-one font-psmedium text-left text-neutral-800">
            {title}
          </div>
          <div className="body-two  text-neutral-600">{amount}</div>
        </div>
        <div className="flex">
          <IconDownload size={16} stroke={1} className="" />
          <div className=" text-neutral-600 body-two"> {download}</div>
        </div>
      </section>
    </a>
  );
};

export default ItemCard;
