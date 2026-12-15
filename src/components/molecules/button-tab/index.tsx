import clsx from 'clsx';

type ButtonTabProps = {
	active?: boolean;
	className?: string;
	label: string;
	onClick: () => void;
};

const OcButtonTab = ({
	active = false,
	className,
	label,
	onClick,
}: ButtonTabProps) => {
	return (
		<button
			type="button"
			aria-pressed={active}
			onClick={onClick}
			className={clsx(
				'relative font-medium text-sm sm:text-base whitespace-nowrap rounded-full transition-colors py-2 px-1.5 sm:px-5 text-primary-400 hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-primary-400',
				// Lighter than the active background, so its movement stays visible
				!active && 'hover:bg-primary-10/50 dark:hover:bg-[#293B54]/50',
				className
			)}
		>
			{label}
		</button>
	);
};

export default OcButtonTab;
