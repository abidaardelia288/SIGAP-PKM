import React from 'react';
import { AvatarConfig, CharacterExpression } from '../types/game';

interface AvatarSvgProps {
  avatar: AvatarConfig;
  expression?: CharacterExpression;
  size?: number;
  className?: string;
  flipHorizontal?: boolean;
}

export const AvatarSvg: React.FC<AvatarSvgProps> = ({
  avatar,
  expression = 'neutral',
  size = 160,
  className = '',
  flipHorizontal = false,
}) => {
  const { skinTone, hairStyle, hairColor, shirtColor, accessory } = avatar;

  // Darker shade helper for subtle outlines/hair shading
  const eyeY = 92;

  const renderMouth = () => {
    switch (expression) {
      case 'happy':
        return (
          <path
            d="M84 114C88 125 112 125 116 114"
            stroke="#173D69"
            strokeWidth="4"
            strokeLinecap="round"
            fill="#FFFFFF"
          />
        );
      case 'brave':
        return (
          <path
            d="M85 115C91 122 109 122 115 115"
            stroke="#173D69"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'sad':
        return (
          <path
            d="M88 121C94 114 106 114 112 121"
            stroke="#173D69"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'worried':
        return (
          <path
            d="M88 118C93 115 97 119 101 117C105 115 109 119 113 117"
            stroke="#173D69"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'sorry':
        return (
          <path
            d="M92 117H108"
            stroke="#173D69"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        );
      default:
        return (
          <path
            d="M88 115C93 120 107 120 112 115"
            stroke="#173D69"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
          />
        );
    }
  };

  const renderEyebrows = () => {
    switch (expression) {
      case 'sad':
      case 'worried':
      case 'sorry':
        return (
          <>
            <path d="M74 79C79 77 85 74 88 72" stroke="#2B2320" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M126 79C121 77 115 74 112 72" stroke="#2B2320" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'brave':
        return (
          <>
            <path d="M73 74L89 78" stroke="#2B2320" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M127 74L111 78" stroke="#2B2320" strokeWidth="3.8" strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <path d="M74 76C79 73 85 73 89 75" stroke="#2B2320" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M126 76C121 73 115 73 111 75" stroke="#2B2320" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
    }
  };

  const showEyelashes =
    avatar.gender === 'female' ||
    (avatar.gender !== 'male' &&
      (avatar.isFemale ||
        hairStyle === 'hijab' ||
        hairStyle === 'ponytail' ||
        hairStyle === 'bob' ||
        hairStyle === 'long_wavy' ||
        hairStyle === 'curly_bob'));

  const renderEyes = () => {
    if (expression === 'happy') {
      return (
        <>
          <path d="M75 93C78 86 86 86 89 93" stroke="#173D69" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M111 93C114 86 122 86 125 93" stroke="#173D69" strokeWidth="4" strokeLinecap="round" fill="none" />
          {showEyelashes && (
            <>
              <path d="M74 91L70 88" stroke="#173D69" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M126 91L130 88" stroke="#173D69" strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}
        </>
      );
    }
    return (
      <>
        <circle cx="82" cy={eyeY} r="5.5" fill="#173D69" />
        <circle cx="118" cy={eyeY} r="5.5" fill="#173D69" />
        <circle cx="84" cy={eyeY - 2} r="1.9" fill="#FFFFFF" />
        <circle cx="120" cy={eyeY - 2} r="1.9" fill="#FFFFFF" />
        {showEyelashes && (
          <>
            <path d="M76 88L72 84" stroke="#173D69" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M124 88L128 84" stroke="#173D69" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
      </>
    );
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: flipHorizontal ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      {/* Back Hair Layer */}
      {hairStyle === 'hijab' && (
        <path
          d="M44 96C44 56 68 34 100 34C132 34 156 56 156 96L164 168C144 182 56 182 36 168L44 96Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3.5"
        />
      )}
      {hairStyle === 'bob' && (
        <path
          d="M46 92C46 54 68 35 100 35C132 35 154 54 154 92L158 142C146 148 138 145 134 140H66C62 145 54 148 42 142L46 92Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'long_wavy' && (
        <path
          d="M44 92C44 50 68 34 100 34C132 34 156 50 156 92C162 118 164 146 156 168C144 174 134 166 130 156H70C66 166 56 174 44 168C36 146 38 118 44 92Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'curly_bob' && (
        <g fill={hairColor} stroke="#173D69" strokeWidth="3">
          <circle cx="48" cy="108" r="18" />
          <circle cx="152" cy="108" r="18" />
          <circle cx="52" cy="130" r="16" />
          <circle cx="148" cy="130" r="16" />
          <circle cx="56" cy="76" r="18" />
          <circle cx="144" cy="76" r="18" />
        </g>
      )}
      {hairStyle === 'ponytail' && (
        <>
          <path
            d="M142 64C166 64 176 92 164 126C155 122 148 110 144 95Z"
            fill={hairColor}
            stroke="#173D69"
            strokeWidth="3"
          />
          <circle cx="144" cy="70" r="6" fill="#FFD166" stroke="#173D69" strokeWidth="2.5" />
        </>
      )}

      {/* Ears */}
      {hairStyle !== 'hijab' && (
        <>
          <circle cx="52" cy="98" r="10" fill={skinTone} stroke="#173D69" strokeWidth="3" />
          <circle cx="148" cy="98" r="10" fill={skinTone} stroke="#173D69" strokeWidth="3" />
        </>
      )}

      {/* Shirt / Torso & Outfit Style */}
      <path
        d="M38 198C42 158 66 144 100 144C134 144 158 158 162 198H38Z"
        fill={avatar.outfitStyle === 'vest' ? '#FFFFFF' : shirtColor}
        stroke="#173D69"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {avatar.outfitStyle === 'vest' && (
        <path
          d="M58 198C60 162 76 145 100 145C124 145 140 162 142 198H58Z"
          fill={shirtColor}
          stroke="#173D69"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {avatar.outfitStyle === 'cardigan' && (
        <>
          <path
            d="M84 147L100 198L116 147"
            fill="#FFFFFF"
            stroke="#173D69"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="176" r="2.8" fill="#173D69" />
          <circle cx="100" cy="189" r="2.8" fill="#173D69" />
        </>
      )}
      {/* School Collar */}
      <path
        d="M78 146L100 168L122 146"
        fill="#FFFFFF"
        stroke="#173D69"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Neck */}
      <rect x="86" y="130" width="28" height="22" rx="8" fill={skinTone} stroke="#173D69" strokeWidth="3" />

      {/* Hijab Front Drape */}
      {hairStyle === 'hijab' && (
        <path
          d="M52 132C68 158 132 158 148 132L158 176C125 186 75 186 42 176L52 132Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
        />
      )}

      {/* Head */}
      <circle
        cx="100"
        cy="94"
        r="46"
        fill={skinTone}
        stroke="#173D69"
        strokeWidth="3.5"
      />

      {/* Blush Cheeks */}
      <ellipse cx="70" cy="107" rx="8" ry="4.5" fill="#F3A6B8" opacity="0.6" />
      <ellipse cx="130" cy="107" rx="8" ry="4.5" fill="#F3A6B8" opacity="0.6" />

      {/* Expression */}
      {renderEyebrows()}
      {renderEyes()}
      {renderMouth()}

      {/* Tear drop when sad */}
      {expression === 'sad' && (
        <path
          d="M72 101C72 101 68 108 72 111C76 111 76 105 72 101Z"
          fill="#7DD3FC"
        />
      )}

      {/* Front Hair */}
      {hairStyle === 'short' && (
        <path
          d="M54 88C54 55 74 42 100 42C126 42 146 55 146 88C135 72 118 68 100 68C82 68 65 72 54 88Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'parted' && (
        <path
          d="M53 88C54 52 75 39 102 40C128 41 146 55 147 88C136 74 123 64 114 62C104 74 82 78 53 88Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'spiky' && (
        <path
          d="M53 84L64 46L82 58L100 34L118 58L136 46L147 84C135 69 116 66 100 66C84 66 65 69 53 84Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'bob' && (
        <path
          d="M53 88C54 56 75 43 100 43C125 43 146 56 147 88C136 74 122 70 100 72C78 70 64 74 53 88Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'ponytail' && (
        <path
          d="M54 86C56 54 76 42 100 42C124 42 144 54 146 86C132 70 116 66 100 69C84 66 68 70 54 86Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'curly' && (
        <g fill={hairColor} stroke="#173D69" strokeWidth="2.8">
          <circle cx="62" cy="64" r="14" />
          <circle cx="80" cy="52" r="15" />
          <circle cx="100" cy="48" r="16" />
          <circle cx="120" cy="52" r="15" />
          <circle cx="138" cy="64" r="14" />
        </g>
      )}
      {hairStyle === 'hijab' && (
        <path
          d="M51 94C51 54 72 40 100 40C128 40 149 54 149 94C140 66 120 58 100 58C80 58 60 66 51 94Z"
          fill={hairColor}
          stroke="#173D69"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'long_wavy' && (
        <g>
          <path
            d="M53 88C54 52 75 40 100 40C125 40 146 52 147 88C136 71 120 62 106 62C88 62 66 72 53 88Z"
            fill={hairColor}
            stroke="#173D69"
            strokeWidth="3"
          />
          {/* Cute hairclip for Kak Maya */}
          <rect
            x="124"
            y="62"
            width="16"
            height="7"
            rx="3.5"
            transform="rotate(20 124 62)"
            fill="#FFD166"
            stroke="#173D69"
            strokeWidth="2"
          />
        </g>
      )}
      {hairStyle === 'curly_bob' && (
        <g fill={hairColor} stroke="#173D69" strokeWidth="2.8">
          <circle cx="62" cy="64" r="14" />
          <circle cx="80" cy="52" r="15" />
          <circle cx="100" cy="48" r="16" />
          <circle cx="120" cy="52" r="15" />
          <circle cx="138" cy="64" r="14" />
        </g>
      )}

      {/* Accessories */}
      {accessory === 'glasses' && (
        <g stroke="#173D69" strokeWidth="3.5" fill="rgba(255,255,255,0.22)">
          <circle cx="81" cy={eyeY} r="13" />
          <circle cx="119" cy={eyeY} r="13" />
          <path d="M94 92H106" fill="none" />
        </g>
      )}
      {accessory === 'cap' && (
        <g>
          <path
            d="M54 68C58 40 78 30 100 30C122 30 142 40 146 68H54Z"
            fill="#FFD166"
            stroke="#173D69"
            strokeWidth="3"
          />
          <path
            d="M52 68H164C164 74 156 76 144 75H52V68Z"
            fill="#F2B830"
            stroke="#173D69"
            strokeWidth="3"
          />
        </g>
      )}
      {accessory === 'headband' && (
        <path
          d="M58 66C70 46 130 46 142 66"
          stroke="#F3A6B8"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {accessory === 'pin' && (
        <g>
          <circle cx="128" cy="172" r="10" fill="#FFD166" stroke="#173D69" strokeWidth="2.5" />
          <path
            d="M128 166L129.8 169.8L134 170.4L131 173.3L131.7 177.4L128 175.4L124.3 177.4L125 173.3L122 170.4L126.2 169.8L128 166Z"
            fill="#173D69"
          />
        </g>
      )}
    </svg>
  );
};
