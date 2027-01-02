import { Navigate, generatePath, useLocation, useParams } from "react-router-dom";

// Links viejos que ya se compartieron siguen funcionando y conservan ?lang=.
export default function Redirect({ to }) {
  const { search } = useLocation();
  const routeParams = useParams();
  const [pattern, query] = to.split("?");
  const path = generatePath(pattern, routeParams);
  const params = new URLSearchParams(query);
  new URLSearchParams(search).forEach((value, key) => params.set(key, value));
  const qs = params.toString();
  return <Navigate to={qs ? `${path}?${qs}` : path} replace />;
}
