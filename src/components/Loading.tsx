type Props = {
  size?: number;
  label?: string;
  fullScreen?: boolean;
};

export default function Loading({ size = 32, label, fullScreen = false }: Props) {
  return (
    <div
      className={
        fullScreen
          ? "flex min-h-screen flex-col items-center justify-center gap-3"
          : "flex w-full flex-col items-center justify-center gap-3 py-12"
      }
    >
      <span
        style={{ width: size, height: size }}
        className="animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"
      />
      {label && <p className="text-sm text-gray-500">{label}</p>}
    </div>
  );
}