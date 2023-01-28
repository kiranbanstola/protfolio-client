import { IconStar } from "@tabler/icons";
const ReviewCard = ({
  userImage,
  userName,
  userLocation,
  position_company,
  message,
  rating,
}) => {
  return (
    <div className="p-[32px] bg-neutral-100 border-[1px] border-neutral-300 rounded-[16px]">
      <div>
        <div className=" flex-row">
          <span>{userName}</span>
          <span>{userLocation}</span>
        </div>
        <div className="flex-column gap-1">
          <IconStar className="text-[#F3D430]" fill="#F3D430" />
          {rating}
        </div>
      </div>

      <div>{message}</div>
    </div>
  );
};

export default ReviewCard;
