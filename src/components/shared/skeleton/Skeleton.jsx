// مكون Skeleton عام
function Skeleton({
  width = "100%",
  height = "20px",
  rounded = "rounded-md",
  className = "",
}) {
  return (
    <div
      className={`skeleton ${rounded} ${className}`}
      style={{
        width,
        height,
      }}
      aria-hidden="true"
    />
  );
}

export default Skeleton;