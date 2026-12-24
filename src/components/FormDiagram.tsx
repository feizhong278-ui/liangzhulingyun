interface FormDiagramProps {
  caption?: string;
}

/**
 * An original geometric reading of "outer square, inner circle".
 * It is a design diagram, not an archaeological survey drawing.
 */
export function FormDiagram({ caption = '外方内圆 · 结构示意' }: FormDiagramProps) {
  return (
    <figure className="form-diagram">
      <div className="form-diagram__frame">
        <svg
          viewBox="0 0 360 360"
          role="img"
          aria-label="玉琮外方内圆结构的几何示意图，由方形、圆形和中心孔组成"
          fill="none"
        >
          <rect x="24" y="24" width="312" height="312" stroke="currentColor" strokeWidth="1" opacity="0.25" />
          <path d="M24 86H66M24 128H44M24 170H66M24 212H44M24 254H66M24 296H44" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
          <path d="M294 24V66M336 24V44M274 24V66M234 24V44M194 24V66M154 24V44" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
          <rect x="74" y="74" width="212" height="212" stroke="currentColor" strokeWidth="1.2" />
          <rect x="98" y="98" width="164" height="164" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <circle cx="180" cy="180" r="104" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="180" cy="180" r="70" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <circle cx="180" cy="180" r="26" stroke="currentColor" strokeWidth="1.1" />
          <path d="M74 180H336M180 74V336" stroke="currentColor" strokeWidth="0.8" opacity="0.3" strokeDasharray="3 7" />
          <path d="M116 116L244 244M244 116L116 244" stroke="currentColor" strokeWidth="0.7" opacity="0.2" />
          <g fill="currentColor" opacity="0.7">
            <circle cx="74" cy="74" r="2.2" />
            <circle cx="286" cy="74" r="2.2" />
            <circle cx="74" cy="286" r="2.2" />
            <circle cx="286" cy="286" r="2.2" />
            <circle cx="180" cy="180" r="2.2" />
          </g>
        </svg>
      </div>
      <figcaption>
        <span>{caption}</span>
        <span>几何结构示意 · 非测绘复原</span>
      </figcaption>
    </figure>
  );
}
