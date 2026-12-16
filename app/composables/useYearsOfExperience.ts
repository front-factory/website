import { CAREER_START_YEAR } from '~~/config';

const computeYears = () => new Date().getFullYear() - CAREER_START_YEAR;

// The prerendered value (build time) goes into the HTML and the Nuxt payload, so the
// first client render matches it. After mount, the value is refreshed with the visitor's current year.
export const useYearsOfExperience = () => {
    const years = useState<number>('years-of-experience', computeYears);

    onMounted(() => {
        years.value = computeYears();
    });

    return years;
};
