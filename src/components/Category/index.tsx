import classes from './Category.module.css'

const Category = ({ children }) => (
  <span className={classes.category}>{children}</span>
)

export default Category