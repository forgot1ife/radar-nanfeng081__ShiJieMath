import type { Course } from './course'
import { setsCourse } from './basic/sets.ts'
import { quadCourse } from './basic/quad.ts'
import { diffCourse } from './basic/diff.ts'

export const courses: Course[] = [setsCourse, quadCourse, diffCourse]
