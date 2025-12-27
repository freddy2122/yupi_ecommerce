import React, { Fragment } from "react";
import Link from "next/link";

type TopBrandProps = Record<string, never>;

const TopBrand: React.FC<TopBrandProps> = () => {
  return (
    <Fragment>
      <div className="brand-panel-contain ">
        <ul>
          <li><span>top brand</span></li>
          <li><span>:</span></li>
          <li><Link href="/collections/leftsidebar">aerie</Link></li>
          <li><Link href="/collections/leftsidebar">baci lingrie</Link></li>
          <li><Link href="/collections/leftsidebar">gerbe</Link></li>
          <li><Link href="/collections/leftsidebar">jolidon</Link></li>
          <li><Link href="/collections/leftsidebar">Wonderbra</Link></li>
          <li><Link href="/collections/leftsidebar">Ultimo</Link></li>
          <li><Link href="/collections/leftsidebar">Vassarette </Link></li>
          <li><Link href="/collections/leftsidebar">Oysho</Link></li>
        </ul>
      </div>
    </Fragment>
  );
};
export default TopBrand;
