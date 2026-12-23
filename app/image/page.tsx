import Image from 'next/image';
import myImage from '@/app/assets/images/images.jpeg';

export default function Page() {
    return (
        <div>
            <img src="https://img.magnific.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_hybrid&w=740&q=80"/>
            <Image src='https://img.magnific.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_hybrid&w=740&q=80' alt='Image' height={200} width={200}></Image>


            <img src="/images.jpeg"/>
            <Image src="/images.jpeg" height={200} width={200} alt='image'></Image>

            <Image src={myImage} height={200} width={200} alt='imgae'></Image>
        </div>
    );
}