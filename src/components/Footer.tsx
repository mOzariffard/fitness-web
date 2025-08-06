import { Github, Instagram, Linkedin } from "lucide-react"

type Props = {}

const Footer = ({}: Props) => {
  return (
    <footer className="bg-primary-100 py-16">
        <div className="justify-content mx-auto w-5/6 gap-16 md:flex"> 
        <div className="mt-16 basis-1/2 md:mt-0">
            <img src="/images/Logo.png" alt="Logo" />
            <p className="my-5">
              Stay active, stay healthy. Your fitness journey starts here!
            </p>
            <p className="my-5">
              Discover tips, workouts, and motivation to achieve your goals.
            </p>
            <p className="my-5">
              Join our community and transform your lifestyle today!
            </p>
            <p className="my-5"> &copy;mOzariffard All Rights Reserved. </p>
        </div >

        <div className="mt-16 basis-1/4 md:mt-0">
        <h4 className="font-bold"> Links </h4>
        <p className="my-5"> <a href="https://www.instagram.com/m.zariffard/"> <Instagram/> </a> </p>
        <p className="my-5"> <a href="https://www.linkedin.com/in/mzariffard"> <Linkedin/> </a>  </p>
        <p className="my-5"> <a href="https://github.com/mOzariffard"> <Github/> </a> </p>
        </div>

        <div className="mt-16 basis-1/4 md:mt-0">
        <h4 className="font-bold"> Contact Us  </h4>
        <p className="my-5"> Lorem, ipsum. </p>
        <p className="my-5"> Et gravida id et etiam</p>
        <p className="my-5">(333)425-6825</p>
        </div>

        </div>
    </footer>
  )
}

export default Footer