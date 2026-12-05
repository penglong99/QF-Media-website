import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." />
      <section className="flex min-h-screen items-center justify-center py-32">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="qf-eyebrow">Error 00:04:04</span>
            <h1 className="mt-6 text-6xl sm:text-8xl text-white">Scene Missing</h1>
            <p className="mx-auto mt-5 max-w-sm qf-body">
              This page didn't make the final cut. Let's get you back to something that did.
            </p>
            <div className="mt-10 flex justify-center">
              <Button to="/" variant="primary" icon={<FiArrowLeft />}>
                Back to Home
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
