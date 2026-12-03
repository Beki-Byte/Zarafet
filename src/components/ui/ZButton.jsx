import GlareHover from '../reactbits/GlareHover.jsx';
import StarBorder from '../reactbits/StarBorder.jsx';

/**
 * ZARAFET Button
 * variant: 'primary'   Satinglanz auf Espresso  (Hauptaktion)
 *          'secondary' Satinglanz hell mit Rahmen (weitere Aktionen)
 *          'special'   Goldlinie                 (Gründungspartner, Elite; höchstens einmal pro Seite)
 */
export default function ZButton({ href, type = 'button', variant = 'primary', size, full = false, onDark = false, children }) {
  const cls = ['zbtn', `zbtn--${variant}`, size === 'small' && 'zbtn--small', full && 'zbtn--full'].filter(Boolean).join(' ');

  if (variant === 'special') {
    return (
      <StarBorder
        as={href ? 'a' : 'button'}
        href={href}
        type={href ? undefined : type}
        className={cls}
        theme="light"
        color="#C68A51"
        trailColor="#B8865E"
        backgroundColor={onDark ? '#744927' : '#F2E3D4'}
        textColor={onDark ? '#F2E3D4' : '#744927'}
        borderColor="rgba(198, 138, 81, .45)"
        radius={0}
        thickness={1}
        duration={5}
        glow={0.5}
      >
        {children}
      </StarBorder>
    );
  }

  const inner = href ? (
    <a className={cls} href={href}>{children}</a>
  ) : (
    <button className={cls} type={type}>{children}</button>
  );

  return (
    <GlareHover
      className={`zglare zglare--${variant}${full ? ' zglare--full' : ''}`}
      background="transparent"
      borderRadius="0px"
      borderColor="transparent"
      glareColor={variant === 'primary' ? '#FFF2E2' : '#C68A51'}
      glareOpacity={variant === 'primary' ? 0.55 : 0.4}
      glareSize={70}
      transitionDuration={900}
    >
      {inner}
    </GlareHover>
  );
}
